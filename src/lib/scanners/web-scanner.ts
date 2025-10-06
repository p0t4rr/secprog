import axios from 'axios';
import * as cheerio from 'cheerio';
import { URL } from 'url';

export interface WebScanOptions {
  scanType: 'quick' | 'full' | 'custom';
  includeAjaxSpider: boolean;
  authRequired: boolean;
  authUsername?: string;
  authPassword?: string;
  scanPolicy?: string;
  excludeUrls?: string[];
  maxDepth?: number;
  maxPages?: number;
  userAgent?: string;
  cookies?: string;
  headers?: Record<string, string>;
  followRedirects?: boolean;
  timeout?: number;
}

export interface WebVulnerability {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  confidence: number;
  category: string;
  location: string;
  evidence: string;
  recommendation: string;
  cvss?: number;
  cve?: string;
  references?: string[];
  proofOfConcept?: string;
}

export interface WebScanResult {
  target: string;
  scanType: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  summary: {
    totalPages: number;
    totalRequests: number;
    vulnerabilities: {
      critical: number;
      high: number;
      medium: number;
      low: number;
      info: number;
    };
  };
  vulnerabilities: WebVulnerability[];
  crawledUrls: string[];
  technologies: Array<{
    name: string;
    version?: string;
    confidence: number;
    categories: string[];
  }>;
  headers: Record<string, string>;
  cookies: Array<{
    name: string;
    value: string;
    domain: string;
    path: string;
    secure: boolean;
    httpOnly: boolean;
    sameSite?: string;
  }>;
  forms: Array<{
    action: string;
    method: string;
    inputs: Array<{
      name: string;
      type: string;
      required: boolean;
    }>;
  }>;
}

export class WebVulnerabilityScanner {
  private crawledUrls: Set<string> = new Set();
  private vulnerabilities: WebVulnerability[] = [];
  private technologies: any[] = [];
  private forms: any[] = [];
  private cookies: any[] = [];
  private headers: Record<string, string> = {};

  async scanTarget(target: string, options: WebScanOptions): Promise<WebScanResult> {
    const startTime = new Date();
    
    try {
      // Reset state
      this.crawledUrls.clear();
      this.vulnerabilities = [];
      this.technologies = [];
      this.forms = [];
      this.cookies = [];
      this.headers = {};

      console.log(`Starting web vulnerability scan for: ${target}`);

      // Initial request to get basic info
      const initialResponse = await this.makeRequest(target, options);
      this.headers = initialResponse.headers;

      // Technology detection
      await this.detectTechnologies(target, initialResponse.data, initialResponse.headers);

      // Crawl and scan
      await this.crawlAndScan(target, options);

      // Security headers analysis
      await this.analyzeSecurityHeaders(this.headers);

      // SSL/TLS analysis if HTTPS
      if (target.startsWith('https://')) {
        await this.analyzeSslConfiguration(target);
      }

      const endTime = new Date();
      const duration = endTime.getTime() - startTime.getTime();

      return {
        target,
        scanType: options.scanType,
        startTime,
        endTime,
        duration,
        summary: {
          totalPages: this.crawledUrls.size,
          totalRequests: this.crawledUrls.size,
          vulnerabilities: this.categorizeVulnerabilities()
        },
        vulnerabilities: this.vulnerabilities,
        crawledUrls: Array.from(this.crawledUrls),
        technologies: this.technologies,
        headers: this.headers,
        cookies: this.cookies,
        forms: this.forms
      };

    } catch (error) {
      console.error('Web scan error:', error);
      throw new Error(`Web vulnerability scan failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async makeRequest(url: string, options: WebScanOptions, method: string = 'GET', data?: any): Promise<any> {
    const config: any = {
      method,
      url,
      timeout: options.timeout || 10000,
      maxRedirects: options.followRedirects ? 5 : 0,
      headers: {
        'User-Agent': options.userAgent || 'Mozilla/5.0 (compatible; VAPTScanner/1.0)',
        ...options.headers
      },
      validateStatus: () => true // Accept all status codes
    };

    if (options.authRequired && options.authUsername && options.authPassword) {
      config.auth = {
        username: options.authUsername,
        password: options.authPassword
      };
    }

    if (options.cookies) {
      config.headers['Cookie'] = options.cookies;
    }

    if (data) {
      config.data = data;
    }

    try {
      const response = await axios(config);
      return response;
    } catch (error) {
      console.error(`Request failed for ${url}:`, error);
      throw error;
    }
  }

  private async crawlAndScan(baseUrl: string, options: WebScanOptions): Promise<void> {
    const urlQueue: string[] = [baseUrl];
    const maxDepth = options.maxDepth || 3;
    const maxPages = options.maxPages || 50;
    let currentDepth = 0;

    while (urlQueue.length > 0 && this.crawledUrls.size < maxPages && currentDepth < maxDepth) {
      const currentUrl = urlQueue.shift()!;
      
      if (this.crawledUrls.has(currentUrl) || this.shouldExcludeUrl(currentUrl, options.excludeUrls)) {
        continue;
      }

      try {
        console.log(`Scanning: ${currentUrl}`);
        this.crawledUrls.add(currentUrl);

        const response = await this.makeRequest(currentUrl, options);
        
        if (response.status === 200 && response.headers['content-type']?.includes('text/html')) {
          const $ = cheerio.load(response.data);
          
          // Extract forms
          this.extractForms($, currentUrl);
          
          // Extract links for further crawling
          const links = this.extractLinks($, currentUrl);
          urlQueue.push(...links);

          // Vulnerability scanning
          await this.scanForVulnerabilities(currentUrl, response, $, options);
        }

      } catch (error) {
        console.error(`Error scanning ${currentUrl}:`, error);
      }

      currentDepth++;
    }
  }

  private shouldExcludeUrl(url: string, excludeUrls?: string[]): boolean {
    if (!excludeUrls) return false;
    
    return excludeUrls.some(pattern => {
      const regex = new RegExp(pattern.replace(/\*/g, '.*'));
      return regex.test(url);
    });
  }

  private extractLinks($: cheerio.CheerioAPI, baseUrl: string): string[] {
    const links: string[] = [];
    const baseUrlObj = new URL(baseUrl);

    $('a[href]').each((_, element) => {
      const href = $(element).attr('href');
      if (href) {
        try {
          const absoluteUrl = new URL(href, baseUrl).toString();
          const urlObj = new URL(absoluteUrl);
          
          // Only crawl same domain
          if (urlObj.hostname === baseUrlObj.hostname) {
            links.push(absoluteUrl);
          }
        } catch (error) {
          // Invalid URL, skip
        }
      }
    });

    return [...new Set(links)]; // Remove duplicates
  }

  private extractForms($: cheerio.CheerioAPI, url: string): void {
    $('form').each((_, form) => {
      const $form = $(form);
      const action = $form.attr('action') || url;
      const method = ($form.attr('method') || 'GET').toUpperCase();
      
      const inputs: any[] = [];
      $form.find('input, textarea, select').each((_, input) => {
        const $input = $(input);
        inputs.push({
          name: $input.attr('name') || '',
          type: $input.attr('type') || 'text',
          required: $input.attr('required') !== undefined
        });
      });

      this.forms.push({
        url,
        action: new URL(action, url).toString(),
        method,
        inputs
      });
    });
  }

  private async scanForVulnerabilities(url: string, response: any, $: cheerio.CheerioAPI, options: WebScanOptions): Promise<void> {
    // SQL Injection testing
    await this.testSqlInjection(url, options);
    
    // XSS testing
    await this.testXss(url, $, options);
    
    // CSRF testing
    this.testCsrf(url, $);
    
    // Directory traversal testing
    await this.testDirectoryTraversal(url, options);
    
    // Information disclosure
    this.testInformationDisclosure(response.data, url);
    
    // Insecure cookies
    this.analyzeCookies(response.headers['set-cookie'], url);
    
    // Content Security Policy
    this.analyzeContentSecurityPolicy(response.headers, url);
  }

  private async testSqlInjection(url: string, options: WebScanOptions): Promise<void> {
    const sqlPayloads = [
      "' OR '1'='1",
      "' OR '1'='1' --",
      "' OR '1'='1' /*",
      "'; DROP TABLE users; --",
      "' UNION SELECT NULL, NULL, NULL --",
      "1' AND (SELECT COUNT(*) FROM information_schema.tables)>0 AND '1'='1"
    ];

    for (const form of this.forms.filter(f => f.url === url)) {
      for (const payload of sqlPayloads) {
        try {
          const testData: any = {};
          form.inputs.forEach((input: any) => {
            if (input.type !== 'submit' && input.type !== 'button') {
              testData[input.name] = payload;
            }
          });

          const response = await this.makeRequest(form.action, options, form.method, testData);
          
          if (this.detectSqlError(response.data)) {
            this.addVulnerability({
              id: `sql-injection-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              title: 'SQL Injection Vulnerability',
              description: `SQL injection vulnerability detected in form at ${form.action}`,
              severity: 'critical',
              confidence: 85,
              category: 'Injection',
              location: form.action,
              evidence: `Payload: ${payload}`,
              recommendation: 'Use parameterized queries or prepared statements to prevent SQL injection attacks.',
              cvss: 9.8
            });
            break; // Found vulnerability, no need to test more payloads for this form
          }
        } catch (error) {
          // Request failed, continue with next payload
        }
      }
    }
  }

  private detectSqlError(responseBody: string): boolean {
    const sqlErrorPatterns = [
      /SQL syntax.*MySQL/i,
      /Warning.*mysql_/i,
      /valid MySQL result/i,
      /PostgreSQL.*ERROR/i,
      /Warning.*pg_/i,
      /valid PostgreSQL result/i,
      /Microsoft Access Driver/i,
      /Microsoft JET Database/i,
      /Oracle error/i,
      /Oracle.*ORA-\d+/i,
      /SQLite.*error/i,
      /sqlite3.OperationalError/i
    ];

    return sqlErrorPatterns.some(pattern => pattern.test(responseBody));
  }

  private async testXss(url: string, $: cheerio.CheerioAPI, options: WebScanOptions): Promise<void> {
    const xssPayloads = [
      '<script>alert("XSS")</script>',
      '"><script>alert("XSS")</script>',
      "'><script>alert('XSS')</script>",
      '<img src=x onerror=alert("XSS")>',
      '<svg onload=alert("XSS")>',
      'javascript:alert("XSS")',
      '<iframe src="javascript:alert(\'XSS\')"></iframe>'
    ];

    for (const form of this.forms.filter(f => f.url === url)) {
      for (const payload of xssPayloads) {
        try {
          const testData: any = {};
          form.inputs.forEach((input: any) => {
            if (input.type !== 'submit' && input.type !== 'button') {
              testData[input.name] = payload;
            }
          });

          const response = await this.makeRequest(form.action, options, form.method, testData);
          
          if (response.data.includes(payload)) {
            this.addVulnerability({
              id: `xss-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              title: 'Cross-Site Scripting (XSS) Vulnerability',
              description: `XSS vulnerability detected in form at ${form.action}`,
              severity: 'high',
              confidence: 90,
              category: 'Cross-Site Scripting',
              location: form.action,
              evidence: `Payload reflected: ${payload}`,
              recommendation: 'Implement proper input validation and output encoding to prevent XSS attacks.',
              cvss: 7.5
            });
            break;
          }
        } catch (error) {
          // Request failed, continue with next payload
        }
      }
    }
  }

  private testCsrf(url: string, $: cheerio.CheerioAPI): void {
    $('form').each((_, form) => {
      const $form = $(form);
      const method = ($form.attr('method') || 'GET').toUpperCase();
      
      if (method === 'POST') {
        const hasCSRFToken = $form.find('input[name*="csrf"], input[name*="token"], input[name*="_token"]').length > 0;
        
        if (!hasCSRFToken) {
          this.addVulnerability({
            id: `csrf-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: 'Cross-Site Request Forgery (CSRF) Vulnerability',
            description: `Form without CSRF protection detected at ${url}`,
            severity: 'medium',
            confidence: 75,
            category: 'Cross-Site Request Forgery',
            location: url,
            evidence: `Form action: ${$form.attr('action') || url}`,
            recommendation: 'Implement CSRF tokens in all state-changing forms.',
            cvss: 6.5
          });
        }
      }
    });
  }

  private async testDirectoryTraversal(url: string, options: WebScanOptions): Promise<void> {
    const traversalPayloads = [
      '../../../etc/passwd',
      '..\\..\\..\\windows\\system32\\drivers\\etc\\hosts',
      '../../../etc/shadow',
      '../../../proc/version',
      '....//....//....//etc/passwd'
    ];

    const urlObj = new URL(url);
    const params = urlObj.searchParams;

    for (const [paramName] of params) {
      for (const payload of traversalPayloads) {
        try {
          const testUrl = new URL(url);
          testUrl.searchParams.set(paramName, payload);
          
          const response = await this.makeRequest(testUrl.toString(), options);
          
          if (this.detectDirectoryTraversal(response.data)) {
            this.addVulnerability({
              id: `directory-traversal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              title: 'Directory Traversal Vulnerability',
              description: `Directory traversal vulnerability detected in parameter ${paramName}`,
              severity: 'high',
              confidence: 80,
              category: 'Path Traversal',
              location: url,
              evidence: `Parameter: ${paramName}, Payload: ${payload}`,
              recommendation: 'Implement proper input validation and use whitelisting for file access.',
              cvss: 7.5
            });
            break;
          }
        } catch (error) {
          // Request failed, continue
        }
      }
    }
  }

  private detectDirectoryTraversal(responseBody: string): boolean {
    const traversalPatterns = [
      /root:x:0:0:/,
      /daemon:x:1:1:/,
      /\[boot loader\]/i,
      /\[operating systems\]/i,
      /Linux version/i,
      /Microsoft Windows/i
    ];

    return traversalPatterns.some(pattern => pattern.test(responseBody));
  }

  private testInformationDisclosure(responseBody: string, url: string): void {
    const sensitivePatterns = [
      { pattern: /password\s*[:=]\s*["']?[^"'\s]+/gi, title: 'Password in Source Code' },
      { pattern: /api[_-]?key\s*[:=]\s*["']?[^"'\s]+/gi, title: 'API Key in Source Code' },
      { pattern: /secret[_-]?key\s*[:=]\s*["']?[^"'\s]+/gi, title: 'Secret Key in Source Code' },
      { pattern: /private[_-]?key\s*[:=]\s*["']?[^"'\s]+/gi, title: 'Private Key in Source Code' },
      { pattern: /<!--[\s\S]*?-->/g, title: 'HTML Comments' },
      { pattern: /console\.log\([^)]+\)/gi, title: 'Debug Information' },
      { pattern: /TODO|FIXME|HACK|BUG/gi, title: 'Development Comments' }
    ];

    sensitivePatterns.forEach(({ pattern, title }) => {
      const matches = responseBody.match(pattern);
      if (matches && matches.length > 0) {
        this.addVulnerability({
          id: `info-disclosure-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          title: `Information Disclosure: ${title}`,
          description: `Sensitive information found in page source at ${url}`,
          severity: 'low',
          confidence: 70,
          category: 'Information Disclosure',
          location: url,
          evidence: matches.slice(0, 3).join(', '), // Show first 3 matches
          recommendation: 'Remove sensitive information from client-side code and HTML comments.',
          cvss: 3.1
        });
      }
    });
  }

  private analyzeCookies(setCookieHeaders: string[] | undefined, url: string): void {
    if (!setCookieHeaders) return;

    setCookieHeaders.forEach(cookieHeader => {
      const cookieParts = cookieHeader.split(';');
      const [nameValue] = cookieParts;
      const [name, value] = nameValue.split('=');

      const cookie = {
        name: name.trim(),
        value: value?.trim() || '',
        domain: '',
        path: '/',
        secure: false,
        httpOnly: false,
        sameSite: undefined as string | undefined
      };

      cookieParts.slice(1).forEach(part => {
        const [key, val] = part.trim().split('=');
        switch (key.toLowerCase()) {
          case 'domain':
            cookie.domain = val;
            break;
          case 'path':
            cookie.path = val;
            break;
          case 'secure':
            cookie.secure = true;
            break;
          case 'httponly':
            cookie.httpOnly = true;
            break;
          case 'samesite':
            cookie.sameSite = val;
            break;
        }
      });

      this.cookies.push(cookie);

      // Check for insecure cookies
      if (!cookie.secure && url.startsWith('https://')) {
        this.addVulnerability({
          id: `insecure-cookie-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          title: 'Insecure Cookie Configuration',
          description: `Cookie ${name} is not marked as Secure`,
          severity: 'medium',
          confidence: 90,
          category: 'Insecure Cookie',
          location: url,
          evidence: `Cookie: ${name}`,
          recommendation: 'Mark sensitive cookies with Secure flag when using HTTPS.',
          cvss: 5.3
        });
      }

      if (!cookie.httpOnly) {
        this.addVulnerability({
          id: `httponly-cookie-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          title: 'Missing HttpOnly Flag',
          description: `Cookie ${name} is not marked as HttpOnly`,
          severity: 'medium',
          confidence: 85,
          category: 'Insecure Cookie',
          location: url,
          evidence: `Cookie: ${name}`,
          recommendation: 'Mark sensitive cookies with HttpOnly flag to prevent XSS attacks.',
          cvss: 5.3
        });
      }
    });
  }

  private analyzeContentSecurityPolicy(headers: Record<string, string>, url: string): void {
    const csp = headers['content-security-policy'] || headers['x-content-security-policy'];
    
    if (!csp) {
      this.addVulnerability({
        id: `missing-csp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        title: 'Missing Content Security Policy',
        description: 'No Content Security Policy header found',
        severity: 'medium',
        confidence: 95,
        category: 'Missing Security Header',
        location: url,
        evidence: 'No CSP header present',
        recommendation: 'Implement Content Security Policy to prevent XSS and data injection attacks.',
        cvss: 5.3
      });
    } else {
      // Check for unsafe CSP directives
      if (csp.includes("'unsafe-inline'") || csp.includes("'unsafe-eval'")) {
        this.addVulnerability({
          id: `unsafe-csp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          title: 'Unsafe Content Security Policy',
          description: 'CSP contains unsafe directives',
          severity: 'medium',
          confidence: 90,
          category: 'Weak Security Header',
          location: url,
          evidence: `CSP: ${csp}`,
          recommendation: 'Remove unsafe-inline and unsafe-eval from CSP directives.',
          cvss: 5.3
        });
      }
    }
  }

  private async analyzeSecurityHeaders(headers: Record<string, string>): Promise<void> {
    const securityHeaders = [
      { name: 'x-frame-options', title: 'X-Frame-Options' },
      { name: 'x-content-type-options', title: 'X-Content-Type-Options' },
      { name: 'x-xss-protection', title: 'X-XSS-Protection' },
      { name: 'strict-transport-security', title: 'Strict-Transport-Security' },
      { name: 'referrer-policy', title: 'Referrer-Policy' }
    ];

    securityHeaders.forEach(({ name, title }) => {
      if (!headers[name]) {
        this.addVulnerability({
          id: `missing-header-${name}-${Date.now()}`,
          title: `Missing Security Header: ${title}`,
          description: `${title} header is not present`,
          severity: 'low',
          confidence: 95,
          category: 'Missing Security Header',
          location: 'Response Headers',
          evidence: `Missing header: ${title}`,
          recommendation: `Implement ${title} header for enhanced security.`,
          cvss: 3.1
        });
      }
    });
  }

  private async analyzeSslConfiguration(url: string): Promise<void> {
    try {
      const urlObj = new URL(url);
      // This would require additional SSL analysis libraries
      // For now, we'll add a placeholder
      console.log(`SSL analysis for ${urlObj.hostname} would be performed here`);
    } catch (error) {
      console.error('SSL analysis error:', error);
    }
  }

  private async detectTechnologies(url: string, html: string, headers: Record<string, string>): Promise<void> {
    // Server detection
    const server = headers['server'];
    if (server) {
      this.technologies.push({
        name: server.split('/')[0],
        version: server.split('/')[1],
        confidence: 100,
        categories: ['Web Server']
      });
    }

    // Framework detection from HTML
    const $ = cheerio.load(html);
    
    // WordPress detection
    if (html.includes('wp-content') || html.includes('wordpress')) {
      this.technologies.push({
        name: 'WordPress',
        confidence: 90,
        categories: ['CMS']
      });
    }

    // React detection
    if (html.includes('react') || $('script[src*="react"]').length > 0) {
      this.technologies.push({
        name: 'React',
        confidence: 85,
        categories: ['JavaScript Framework']
      });
    }

    // jQuery detection
    if ($('script[src*="jquery"]').length > 0 || html.includes('jQuery')) {
      this.technologies.push({
        name: 'jQuery',
        confidence: 95,
        categories: ['JavaScript Library']
      });
    }

    // Bootstrap detection
    if (html.includes('bootstrap') || $('link[href*="bootstrap"]').length > 0) {
      this.technologies.push({
        name: 'Bootstrap',
        confidence: 90,
        categories: ['CSS Framework']
      });
    }
  }

  private addVulnerability(vulnerability: WebVulnerability): void {
    this.vulnerabilities.push(vulnerability);
  }

  private categorizeVulnerabilities(): any {
    const categories = { critical: 0, high: 0, medium: 0, low: 0, info: 0 };
    
    this.vulnerabilities.forEach(vuln => {
      categories[vuln.severity]++;
    });

    return categories;
  }
}
