import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

export interface APIScanOptions {
  baseUrl: string;
  authType: 'none' | 'basic' | 'bearer' | 'oauth2' | 'apikey';
  authCredentials?: {
    username?: string;
    password?: string;
    token?: string;
    apiKey?: string;
    apiKeyHeader?: string;
  };
  endpoints: string[];
  testTypes: string[];
  maxDepth?: number;
  timeout?: number;
  userAgent?: string;
  customHeaders?: Record<string, string>;
}

export interface APIVulnerability {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  category: string;
  endpoint: string;
  method: string;
  evidence: string;
  recommendation: string;
  cvss?: number;
  cve?: string;
}

export interface APIScanResult {
  target: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  summary: {
    totalEndpoints: number;
    testedEndpoints: number;
    vulnerabilities: {
      critical: number;
      high: number;
      medium: number;
      low: number;
      info: number;
    };
  };
  endpoints: Array<{
    path: string;
    method: string;
    status: number;
    responseTime: number;
    authenticated: boolean;
    parameters: string[];
    headers: Record<string, string>;
  }>;
  vulnerabilities: APIVulnerability[];
  authentication: {
    type: string;
    working: boolean;
    issues: string[];
  };
  rateLimit: {
    detected: boolean;
    limit?: number;
    window?: number;
    headers?: Record<string, string>;
  };
}

export class APISecurityScanner {
  private vulnerabilities: APIVulnerability[] = [];
  private endpoints: any[] = [];

  async scanTarget(options: APIScanOptions): Promise<APIScanResult> {
    const startTime = new Date();
    
    console.log(`Starting API security scan for: ${options.baseUrl}`);

    try {
      this.vulnerabilities = [];
      this.endpoints = [];

      // Test authentication
      const authResult = await this.testAuthentication(options);

      // Discover and test endpoints
      await this.discoverEndpoints(options);
      
      // Test each endpoint
      for (const endpoint of options.endpoints) {
        await this.testEndpoint(endpoint, options);
      }

      // Test for common vulnerabilities
      await this.testCommonVulnerabilities(options);

      // Test rate limiting
      const rateLimitResult = await this.testRateLimit(options);

      const endTime = new Date();
      
      return {
        target: options.baseUrl,
        startTime,
        endTime,
        duration: endTime.getTime() - startTime.getTime(),
        summary: {
          totalEndpoints: options.endpoints.length,
          testedEndpoints: this.endpoints.length,
          vulnerabilities: this.categorizeVulnerabilities()
        },
        endpoints: this.endpoints,
        vulnerabilities: this.vulnerabilities,
        authentication: authResult,
        rateLimit: rateLimitResult
      };

    } catch (error) {
      console.error('API scan error:', error);
      throw new Error(`API security scan failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async testAuthentication(options: APIScanOptions): Promise<any> {
    const result = {
      type: options.authType,
      working: false,
      issues: [] as string[]
    };

    if (options.authType === 'none') {
      result.working = true;
      return result;
    }

    try {
      const config = this.buildAuthConfig(options);
      const response = await axios.get(options.baseUrl, config);
      
      if (response.status === 200) {
        result.working = true;
      } else if (response.status === 401) {
        result.issues.push('Authentication failed - invalid credentials');
      } else if (response.status === 403) {
        result.issues.push('Authentication succeeded but access forbidden');
      }
    } catch (error) {
      result.issues.push(`Authentication test failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    return result;
  }

  private buildAuthConfig(options: APIScanOptions): AxiosRequestConfig {
    const config: AxiosRequestConfig = {
      timeout: options.timeout || 10000,
      headers: {
        'User-Agent': options.userAgent || 'Mozilla/5.0 (compatible; VAPTScanner/1.0)',
        ...options.customHeaders
      }
    };

    switch (options.authType) {
      case 'basic':
        if (options.authCredentials?.username && options.authCredentials?.password) {
          config.auth = {
            username: options.authCredentials.username,
            password: options.authCredentials.password
          };
        }
        break;
      case 'bearer':
        if (options.authCredentials?.token) {
          config.headers!['Authorization'] = `Bearer ${options.authCredentials.token}`;
        }
        break;
      case 'apikey':
        if (options.authCredentials?.apiKey && options.authCredentials?.apiKeyHeader) {
          config.headers![options.authCredentials.apiKeyHeader] = options.authCredentials.apiKey;
        }
        break;
    }

    return config;
  }

  private async discoverEndpoints(options: APIScanOptions): Promise<void> {
    // Try to discover API documentation endpoints
    const docEndpoints = [
      '/swagger.json',
      '/swagger.yaml',
      '/api-docs',
      '/docs',
      '/openapi.json',
      '/api/swagger.json',
      '/v1/swagger.json',
      '/v2/swagger.json'
    ];

    for (const docEndpoint of docEndpoints) {
      try {
        const config = this.buildAuthConfig(options);
        const response = await axios.get(`${options.baseUrl}${docEndpoint}`, config);
        
        if (response.status === 200) {
          console.log(`Found API documentation at: ${docEndpoint}`);
          // Parse Swagger/OpenAPI spec if found
          this.parseAPISpec(response.data, options);
        }
      } catch (error) {
        // Documentation endpoint not found, continue
      }
    }
  }

  private parseAPISpec(spec: any, options: APIScanOptions): void {
    try {
      if (spec.paths) {
        // OpenAPI/Swagger spec
        Object.keys(spec.paths).forEach(path => {
          const methods = Object.keys(spec.paths[path]);
          methods.forEach(method => {
            if (!options.endpoints.includes(path)) {
              options.endpoints.push(path);
            }
          });
        });
      }
    } catch (error) {
      console.error('Error parsing API spec:', error);
    }
  }

  private async testEndpoint(endpoint: string, options: APIScanOptions): Promise<void> {
    const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'];
    
    for (const method of methods) {
      try {
        const startTime = Date.now();
        const config = this.buildAuthConfig(options);
        config.method = method as any;
        config.url = `${options.baseUrl}${endpoint}`;
        
        const response = await axios(config);
        const responseTime = Date.now() - startTime;

        this.endpoints.push({
          path: endpoint,
          method,
          status: response.status,
          responseTime,
          authenticated: response.status !== 401,
          parameters: this.extractParameters(endpoint),
          headers: response.headers
        });

        // Test for vulnerabilities on this endpoint
        await this.testEndpointVulnerabilities(endpoint, method, response, options);

      } catch (error: any) {
        if (error.response) {
          this.endpoints.push({
            path: endpoint,
            method,
            status: error.response.status,
            responseTime: 0,
            authenticated: error.response.status !== 401,
            parameters: this.extractParameters(endpoint),
            headers: error.response.headers || {}
          });
        }
      }
    }
  }

  private extractParameters(endpoint: string): string[] {
    const params: string[] = [];
    const pathParams = endpoint.match(/{([^}]+)}/g);
    if (pathParams) {
      pathParams.forEach(param => {
        params.push(param.replace(/[{}]/g, ''));
      });
    }
    return params;
  }

  private async testEndpointVulnerabilities(endpoint: string, method: string, response: AxiosResponse, options: APIScanOptions): Promise<void> {
    // Test for SQL injection
    if (method === 'GET' || method === 'POST') {
      await this.testSQLInjection(endpoint, method, options);
    }

    // Test for NoSQL injection
    await this.testNoSQLInjection(endpoint, method, options);

    // Test for authentication bypass
    await this.testAuthenticationBypass(endpoint, method, options);

    // Test for IDOR
    await this.testIDOR(endpoint, method, options);

    // Check response headers for security issues
    this.analyzeResponseHeaders(endpoint, method, response.headers as Record<string, string>);

    // Check for sensitive data exposure
    this.checkSensitiveDataExposure(endpoint, method, response.data);
  }

  private async testSQLInjection(endpoint: string, method: string, options: APIScanOptions): Promise<void> {
    const sqlPayloads = [
      "' OR '1'='1",
      "'; DROP TABLE users; --",
      "' UNION SELECT NULL, NULL, NULL --",
      "1' AND (SELECT COUNT(*) FROM information_schema.tables)>0 AND '1'='1"
    ];

    for (const payload of sqlPayloads) {
      try {
        const config = this.buildAuthConfig(options);
        const testUrl = `${options.baseUrl}${endpoint}?id=${encodeURIComponent(payload)}`;
        
        const response = await axios.get(testUrl, config);
        
        if (this.detectSQLError(response.data)) {
          this.addVulnerability({
            id: `api-sql-injection-${Date.now()}`,
            title: 'SQL Injection Vulnerability',
            description: `SQL injection vulnerability detected in API endpoint`,
            severity: 'critical',
            category: 'Injection',
            endpoint,
            method,
            evidence: `Payload: ${payload}`,
            recommendation: 'Use parameterized queries and input validation',
            cvss: 9.8
          });
          break;
        }
      } catch (error) {
        // Request failed, continue
      }
    }
  }

  private detectSQLError(responseBody: any): boolean {
    const bodyStr = typeof responseBody === 'string' ? responseBody : JSON.stringify(responseBody);
    const sqlErrorPatterns = [
      /SQL syntax.*MySQL/i,
      /Warning.*mysql_/i,
      /PostgreSQL.*ERROR/i,
      /Oracle error/i,
      /SQLite.*error/i
    ];

    return sqlErrorPatterns.some(pattern => pattern.test(bodyStr));
  }

  private async testNoSQLInjection(endpoint: string, method: string, options: APIScanOptions): Promise<void> {
    const nosqlPayloads = [
      '{"$ne": null}',
      '{"$gt": ""}',
      '{"$where": "this.password.match(/.*/)"}',
      '{"$regex": ".*"}'
    ];

    for (const payload of nosqlPayloads) {
      try {
        const config = this.buildAuthConfig(options);
        config.method = method as any;
        config.url = `${options.baseUrl}${endpoint}`;
        config.data = JSON.parse(payload);
        config.headers!['Content-Type'] = 'application/json';
        
        const response = await axios(config);
        
        if (response.status === 200 && response.data) {
          this.addVulnerability({
            id: `api-nosql-injection-${Date.now()}`,
            title: 'NoSQL Injection Vulnerability',
            description: `NoSQL injection vulnerability detected in API endpoint`,
            severity: 'high',
            category: 'Injection',
            endpoint,
            method,
            evidence: `Payload: ${payload}`,
            recommendation: 'Implement proper input validation and use parameterized queries',
            cvss: 8.5
          });
          break;
        }
      } catch (error) {
        // Request failed, continue
      }
    }
  }

  private async testAuthenticationBypass(endpoint: string, method: string, options: APIScanOptions): Promise<void> {
    if (options.authType === 'none') return;

    try {
      // Test without authentication
      const config: AxiosRequestConfig = {
        method: method as any,
        url: `${options.baseUrl}${endpoint}`,
        timeout: options.timeout || 10000,
        headers: {
          'User-Agent': options.userAgent || 'Mozilla/5.0 (compatible; VAPTScanner/1.0)'
        }
      };

      const response = await axios(config);
      
      if (response.status === 200) {
        this.addVulnerability({
          id: `api-auth-bypass-${Date.now()}`,
          title: 'Authentication Bypass',
          description: `API endpoint accessible without authentication`,
          severity: 'high',
          category: 'Authentication',
          endpoint,
          method,
          evidence: `Endpoint returned status ${response.status} without authentication`,
          recommendation: 'Implement proper authentication checks for all sensitive endpoints',
          cvss: 7.5
        });
      }
    } catch (error) {
      // Authentication properly enforced
    }
  }

  private async testIDOR(endpoint: string, method: string, options: APIScanOptions): Promise<void> {
    // Test for Insecure Direct Object References
    const idPatterns = ['/1', '/2', '/admin', '/user/1', '/user/2'];
    
    for (const idPattern of idPatterns) {
      if (endpoint.includes('{id}') || endpoint.includes('{userId}')) {
        const testEndpoint = endpoint.replace(/{[^}]+}/g, idPattern);
        
        try {
          const config = this.buildAuthConfig(options);
          config.method = method as any;
          config.url = `${options.baseUrl}${testEndpoint}`;
          
          const response = await axios(config);
          
          if (response.status === 200 && response.data) {
            this.addVulnerability({
              id: `api-idor-${Date.now()}`,
              title: 'Insecure Direct Object Reference (IDOR)',
              description: `Potential IDOR vulnerability detected`,
              severity: 'medium',
              category: 'Authorization',
              endpoint,
              method,
              evidence: `Endpoint ${testEndpoint} returned data without proper authorization check`,
              recommendation: 'Implement proper authorization checks for object access',
              cvss: 6.5
            });
          }
        } catch (error) {
          // Access properly restricted
        }
      }
    }
  }

  private analyzeResponseHeaders(endpoint: string, method: string, headers: Record<string, string>): void {
    // Check for missing security headers
    const securityHeaders = [
      'x-content-type-options',
      'x-frame-options',
      'x-xss-protection',
      'strict-transport-security',
      'content-security-policy'
    ];

    const missingHeaders = securityHeaders.filter(header => !headers[header.toLowerCase()]);
    
    if (missingHeaders.length > 0) {
      this.addVulnerability({
        id: `api-missing-headers-${Date.now()}`,
        title: 'Missing Security Headers',
        description: `API response missing security headers: ${missingHeaders.join(', ')}`,
        severity: 'low',
        category: 'Security Headers',
        endpoint,
        method,
        evidence: `Missing headers: ${missingHeaders.join(', ')}`,
        recommendation: 'Implement proper security headers in API responses',
        cvss: 3.1
      });
    }

    // Check for information disclosure in headers
    const sensitiveHeaders = ['server', 'x-powered-by', 'x-aspnet-version'];
    const foundSensitive = sensitiveHeaders.filter(header => headers[header.toLowerCase()]);
    
    if (foundSensitive.length > 0) {
      this.addVulnerability({
        id: `api-info-disclosure-headers-${Date.now()}`,
        title: 'Information Disclosure in Headers',
        description: `API response contains sensitive server information`,
        severity: 'info',
        category: 'Information Disclosure',
        endpoint,
        method,
        evidence: `Sensitive headers: ${foundSensitive.join(', ')}`,
        recommendation: 'Remove or obfuscate server information from response headers',
        cvss: 2.1
      });
    }
  }

  private checkSensitiveDataExposure(endpoint: string, method: string, responseData: any): void {
    const dataStr = typeof responseData === 'string' ? responseData : JSON.stringify(responseData);
    
    const sensitivePatterns = [
      { pattern: /password/gi, title: 'Password Field' },
      { pattern: /api[_-]?key/gi, title: 'API Key' },
      { pattern: /secret/gi, title: 'Secret' },
      { pattern: /token/gi, title: 'Token' },
      { pattern: /credit[_-]?card/gi, title: 'Credit Card' },
      { pattern: /ssn|social[_-]?security/gi, title: 'SSN' }
    ];

    sensitivePatterns.forEach(({ pattern, title }) => {
      if (pattern.test(dataStr)) {
        this.addVulnerability({
          id: `api-sensitive-data-${Date.now()}`,
          title: `Sensitive Data Exposure: ${title}`,
          description: `API response may contain sensitive ${title.toLowerCase()} information`,
          severity: 'medium',
          category: 'Sensitive Data Exposure',
          endpoint,
          method,
          evidence: `Response contains ${title.toLowerCase()} references`,
          recommendation: 'Review API response and remove sensitive information',
          cvss: 5.3
        });
      }
    });
  }

  private async testCommonVulnerabilities(options: APIScanOptions): Promise<void> {
    // Test for common API vulnerabilities
    await this.testMassAssignment(options);
    await this.testXXE(options);
    await this.testCSRF(options);
  }

  private async testMassAssignment(options: APIScanOptions): Promise<void> {
    // Test for mass assignment vulnerabilities
    const testData = {
      id: 1,
      role: 'admin',
      isAdmin: true,
      permissions: ['read', 'write', 'delete']
    };

    for (const endpoint of options.endpoints) {
      if (endpoint.includes('user') || endpoint.includes('profile')) {
        try {
          const config = this.buildAuthConfig(options);
          config.method = 'POST';
          config.url = `${options.baseUrl}${endpoint}`;
          config.data = testData;
          config.headers!['Content-Type'] = 'application/json';
          
          const response = await axios(config);
          
          if (response.status === 200 || response.status === 201) {
            this.addVulnerability({
              id: `api-mass-assignment-${Date.now()}`,
              title: 'Mass Assignment Vulnerability',
              description: `API endpoint may be vulnerable to mass assignment attacks`,
              severity: 'medium',
              category: 'Mass Assignment',
              endpoint,
              method: 'POST',
              evidence: `Endpoint accepted unexpected fields in request body`,
              recommendation: 'Implement proper input validation and use whitelisting for allowed fields',
              cvss: 6.5
            });
          }
        } catch (error) {
          // Request failed, continue
        }
      }
    }
  }

  private async testXXE(options: APIScanOptions): Promise<void> {
    const xxePayload = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>
<user><name>&xxe;</name></user>`;

    for (const endpoint of options.endpoints) {
      try {
        const config = this.buildAuthConfig(options);
        config.method = 'POST';
        config.url = `${options.baseUrl}${endpoint}`;
        config.data = xxePayload;
        config.headers!['Content-Type'] = 'application/xml';
        
        const response = await axios(config);
        
        if (response.data && typeof response.data === 'string' && response.data.includes('root:')) {
          this.addVulnerability({
            id: `api-xxe-${Date.now()}`,
            title: 'XML External Entity (XXE) Vulnerability',
            description: `API endpoint vulnerable to XXE attacks`,
            severity: 'high',
            category: 'XXE',
            endpoint,
            method: 'POST',
            evidence: `XXE payload successfully executed`,
            recommendation: 'Disable external entity processing in XML parsers',
            cvss: 8.5
          });
        }
      } catch (error) {
        // Request failed, continue
      }
    }
  }

  private async testCSRF(options: APIScanOptions): Promise<void> {
    // Test for CSRF vulnerabilities in state-changing operations
    const stateMethods = ['POST', 'PUT', 'DELETE', 'PATCH'];
    
    for (const endpoint of options.endpoints) {
      for (const method of stateMethods) {
        try {
          const config: AxiosRequestConfig = {
            method: method as any,
            url: `${options.baseUrl}${endpoint}`,
            timeout: options.timeout || 10000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (compatible; VAPTScanner/1.0)',
              'Origin': 'https://evil.com',
              'Referer': 'https://evil.com/csrf.html'
            }
          };

          const response = await axios(config);
          
          if (response.status === 200 || response.status === 201) {
            this.addVulnerability({
              id: `api-csrf-${Date.now()}`,
              title: 'Cross-Site Request Forgery (CSRF)',
              description: `API endpoint may be vulnerable to CSRF attacks`,
              severity: 'medium',
              category: 'CSRF',
              endpoint,
              method,
              evidence: `State-changing operation accepted from different origin`,
              recommendation: 'Implement CSRF tokens or check Origin/Referer headers',
              cvss: 6.5
            });
          }
        } catch (error) {
          // CSRF protection working or other error
        }
      }
    }
  }

  private async testRateLimit(options: APIScanOptions): Promise<any> {
    const result = {
      detected: false,
      limit: undefined as number | undefined,
      window: undefined as number | undefined,
      headers: {} as Record<string, string>
    };

    try {
      const testEndpoint = options.endpoints[0] || '/';
      const config = this.buildAuthConfig(options);
      
      // Make multiple rapid requests
      const requests = Array(20).fill(null).map(() => 
        axios.get(`${options.baseUrl}${testEndpoint}`, config)
      );

      const responses = await Promise.allSettled(requests);
      
      // Check for rate limiting responses
      responses.forEach((response) => {
        if (response.status === 'fulfilled') {
          const res = response.value;
          if (res.status === 429) {
            result.detected = true;
            result.headers = res.headers as Record<string, string>;
            
            // Extract rate limit info from headers
            if (res.headers['x-ratelimit-limit']) {
              result.limit = parseInt(res.headers['x-ratelimit-limit']);
            }
            if (res.headers['x-ratelimit-window']) {
              result.window = parseInt(res.headers['x-ratelimit-window']);
            }
          }
        }
      });

    } catch (error) {
      console.error('Rate limit test error:', error);
    }

    return result;
  }

  private addVulnerability(vulnerability: APIVulnerability): void {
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
