import axios from 'axios';
import * as net from 'net';

export interface WhoisRecord {
  domain: string;
  registrar: string;
  registrationDate: Date;
  expirationDate: Date;
  lastUpdated: Date;
  status: string[];
  nameservers: string[];
  registrant: {
    name?: string;
    organization?: string;
    email?: string;
    phone?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
      postalCode?: string;
      country?: string;
    };
  };
  admin: {
    name?: string;
    organization?: string;
    email?: string;
    phone?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
      postalCode?: string;
      country?: string;
    };
  };
  tech: {
    name?: string;
    organization?: string;
    email?: string;
    phone?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
      postalCode?: string;
      country?: string;
    };
  };
  dnssec: boolean;
  rawData: string;
}

export interface WhoisVulnerability {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  category: string;
  recommendation: string;
  evidence?: string;
}

export interface WhoisScanOptions {
  checkExpiration: boolean;
  checkPrivacy: boolean;
  checkRegistrar: boolean;
  checkContacts: boolean;
  daysBeforeExpirationWarning?: number;
}

export interface WhoisScanResult {
  target: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  record?: WhoisRecord;
  vulnerabilities: WhoisVulnerability[];
  insights: {
    daysUntilExpiration: number;
    hasPrivacyProtection: boolean;
    registrarReputation: 'good' | 'neutral' | 'poor' | 'unknown';
    domainAge: number; // in days
    isExpired: boolean;
    isExpiringSoon: boolean;
  };
  relatedDomains: string[];
  historicalData?: {
    previousRegistrars: string[];
    registrationHistory: Array<{
      date: Date;
      event: string;
      details: string;
    }>;
  };
}

export class WhoisScanner {
  private whoisServers: { [key: string]: string } = {
    'com': 'whois.verisign-grs.com',
    'net': 'whois.verisign-grs.com',
    'org': 'whois.pir.org',
    'info': 'whois.afilias.net',
    'biz': 'whois.neulevel.biz',
    'us': 'whois.nic.us',
    'uk': 'whois.nic.uk',
    'ca': 'whois.cira.ca',
    'au': 'whois.aunic.net',
    'de': 'whois.denic.de',
    'fr': 'whois.afnic.fr',
    'it': 'whois.nic.it',
    'nl': 'whois.domain-registry.nl',
    'be': 'whois.dns.be',
    'ch': 'whois.nic.ch',
    'at': 'whois.nic.at',
    'se': 'whois.iis.se',
    'dk': 'whois.dk-hostmaster.dk',
    'fi': 'whois.fi',
    'pl': 'whois.dns.pl',
    'cz': 'whois.nic.cz',
    'sk': 'whois.sk-nic.sk',
    'nz': 'whois.srs.net.nz',
    'fj': 'whois.usp.ac.fj',
    'pg': 'whois.nic.net.pg',
    'sb': 'whois.nic.net.sb',
    'vu': 'whois.dnrs.vu',
    'ws': 'whois.website.ws',
    'to': 'whois.tonic.to',
    'tk': 'whois.dot.tk',
    'tv': 'whois.tv',
    'nu': 'whois.iis.nu',
    'as': 'whois.nic.as',
    'ai': 'whois.ai',
    'ag': 'whois.nic.ag',
    'bb': 'whois.telecoms.gov.bb',
    'bz': 'whois.aridnrs.net.mx',
    'dm': 'whois.nic.dm',
    'do': 'whois.nic.do',
    'gd': 'whois.adamsnames.tc',
    'gy': 'whois.registry.gy',
    'ht': 'whois.nic.ht',
    'jm': 'whois.aridnrs.net.mx',
    'kn': 'whois.adamsnames.tc',
    'ky': 'whois.kyregistry.ky',
    'lc': 'whois.adamsnames.tc',
    'ms': 'whois.adamsnames.tc',
    'pr': 'whois.afilias-srs.net',
    'sr': 'whois.sr',
    'sx': 'whois.sx',
    'tc': 'whois.adamsnames.tc',
    'tt': 'whois.aridnrs.net.mx',
    'vc': 'whois.adamsnames.tc',
    'vg': 'whois.adamsnames.tc',
    'vi': 'whois.afilias-srs.net',
    'bt': 'whois.netnames.net',
    'mv': 'whois.nic.mv',
    'in': 'whois.registry.in',
    'cn': 'whois.cnnic.cn',
    'tw': 'whois.twnic.net',
    'hk': 'whois.hkirc.hk',
    'mo': 'whois.monic.mo',
    'jp': 'whois.jprs.jp',
    'kr': 'whois.nic.or.kr',
    'kp': 'whois.kcce.kp',
    'mn': 'whois.nic.mn',
    'th': 'whois.thnic.co.th',
    'la': 'whois.nic.la',
    'kh': 'whois.nic.net.kh',
    'vn': 'whois.nic.vn',
    'my': 'whois.mynic.my',
    'sg': 'whois.sgnic.sg',
    'bn': 'whois.bnnic.bn',
    'id': 'whois.id',
    'ph': 'whois.dot.ph',
    'cc': 'whois.nic.cc',
    'cx': 'whois.nic.cx',
    'nf': 'whois.nic.nf'
  };

  private trustedRegistrars = [
    'GoDaddy', 'Namecheap', 'Google Domains', 'Amazon Route 53', 'Cloudflare',
    'Network Solutions', 'Register.com', 'Tucows', 'eNom', 'Gandi',
    'Hover', 'Name.com', 'Dynadot', 'Porkbun', 'Namesilo'
  ];

  async scanTarget(target: string, options: WhoisScanOptions): Promise<WhoisScanResult> {
    const startTime = new Date();
    
    console.log(`Starting WHOIS lookup for: ${target}`);

    try {
      const result: WhoisScanResult = {
        target,
        startTime,
        endTime: new Date(),
        duration: 0,
        vulnerabilities: [],
        insights: {
          daysUntilExpiration: 0,
          hasPrivacyProtection: false,
          registrarReputation: 'unknown',
          domainAge: 0,
          isExpired: false,
          isExpiringSoon: false
        },
        relatedDomains: []
      };

      // Perform WHOIS lookup
      const whoisData = await this.performWhoisLookup(target);
      if (whoisData) {
        result.record = this.parseWhoisData(whoisData, target);
        
        // Calculate insights
        if (result.record) {
          result.insights = this.calculateInsights(result.record, options);
        }

        // Find related domains
        result.relatedDomains = await this.findRelatedDomains(target, result.record);

        // Analyze vulnerabilities
        result.vulnerabilities = this.analyzeVulnerabilities(result.record, result.insights, options);
      }

      result.endTime = new Date();
      result.duration = result.endTime.getTime() - startTime.getTime();

      return result;

    } catch (error) {
      console.error('WHOIS scan error:', error);
      throw new Error(`WHOIS lookup failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async performWhoisLookup(domain: string): Promise<string | null> {
    try {
      // First try using a WHOIS API service
      const apiResult = await this.tryWhoisAPI(domain);
      if (apiResult) {
        return apiResult;
      }

      // Fallback to direct WHOIS server query
      return await this.queryWhoisServer(domain);
    } catch (error) {
      console.error('WHOIS lookup error:', error);
      return null;
    }
  }

  private async tryWhoisAPI(domain: string): Promise<string | null> {
    try {
      // Try multiple WHOIS API services
      const apiServices = [
        `https://www.whoisxmlapi.com/whoisserver/WhoisService?domainName=${domain}&outputFormat=json`,
        `https://jsonwhois.com/api/v1/whois?domain=${domain}`,
        `https://whois.freeaiapi.xyz/?domain=${domain}`
      ];

      for (const apiUrl of apiServices) {
        try {
          const response = await axios.get(apiUrl, {
            timeout: 10000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (compatible; VAPTScanner/1.0)'
            }
          });

          if (response.data) {
            if (typeof response.data === 'string') {
              return response.data;
            } else if (response.data.WhoisRecord) {
              return JSON.stringify(response.data.WhoisRecord, null, 2);
            } else if (response.data.rawdata) {
              return response.data.rawdata;
            } else {
              return JSON.stringify(response.data, null, 2);
            }
          }
        } catch (apiError) {
          console.log(`API service failed: ${apiUrl}`);
          continue;
        }
      }

      return null;
    } catch (error) {
      console.error('WHOIS API error:', error);
      return null;
    }
  }

  private async queryWhoisServer(domain: string): Promise<string | null> {
    const tld = domain.split('.').pop()?.toLowerCase();
    if (!tld || !this.whoisServers[tld]) {
      throw new Error(`No WHOIS server found for TLD: ${tld}`);
    }

    const whoisServer = this.whoisServers[tld];
    const port = 43;

    return new Promise((resolve, reject) => {
      const socket = new net.Socket();
      let data = '';

      socket.setTimeout(10000);

      socket.connect(port, whoisServer, () => {
        socket.write(domain + '\r\n');
      });

      socket.on('data', (chunk) => {
        data += chunk.toString();
      });

      socket.on('end', () => {
        resolve(data || null);
      });

      socket.on('error', (error) => {
        reject(error);
      });

      socket.on('timeout', () => {
        socket.destroy();
        reject(new Error('WHOIS query timeout'));
      });
    });
  }

  private parseWhoisData(rawData: string, domain: string): WhoisRecord {
    const lines = rawData.split('\n').map(line => line.trim()).filter(line => line);
    
    const record: WhoisRecord = {
      domain,
      registrar: '',
      registrationDate: new Date(),
      expirationDate: new Date(),
      lastUpdated: new Date(),
      status: [],
      nameservers: [],
      registrant: {},
      admin: {},
      tech: {},
      dnssec: false,
      rawData
    };

    let currentSection = 'general';

    for (const line of lines) {
      const [key, ...valueParts] = line.split(':');
      const value = valueParts.join(':').trim();

      if (!key || !value) continue;

      const lowerKey = key.toLowerCase().trim();

      // Determine current section
      if (lowerKey.includes('registrant')) {
        currentSection = 'registrant';
      } else if (lowerKey.includes('admin')) {
        currentSection = 'admin';
      } else if (lowerKey.includes('tech')) {
        currentSection = 'tech';
      }

      // Parse general information
      if (lowerKey.includes('registrar') && !lowerKey.includes('url')) {
        record.registrar = value;
      } else if (lowerKey.includes('creation') || lowerKey.includes('registered')) {
        record.registrationDate = this.parseDate(value);
      } else if (lowerKey.includes('expir') || lowerKey.includes('expires')) {
        record.expirationDate = this.parseDate(value);
      } else if (lowerKey.includes('updated') || lowerKey.includes('modified')) {
        record.lastUpdated = this.parseDate(value);
      } else if (lowerKey.includes('status')) {
        record.status.push(value);
      } else if (lowerKey.includes('name server') || lowerKey.includes('nserver')) {
        record.nameservers.push(value.toLowerCase());
      } else if (lowerKey.includes('dnssec')) {
        record.dnssec = value.toLowerCase().includes('signed') || value.toLowerCase().includes('yes');
      }

      // Parse contact information
      const contact = currentSection === 'registrant' ? record.registrant :
                     currentSection === 'admin' ? record.admin :
                     currentSection === 'tech' ? record.tech : null;

      if (contact) {
        if (lowerKey.includes('name') && !lowerKey.includes('server')) {
          contact.name = value;
        } else if (lowerKey.includes('organization') || lowerKey.includes('org')) {
          contact.organization = value;
        } else if (lowerKey.includes('email')) {
          contact.email = value;
        } else if (lowerKey.includes('phone')) {
          contact.phone = value;
        } else if (lowerKey.includes('street') || lowerKey.includes('address')) {
          if (!contact.address) contact.address = {};
          contact.address.street = value;
        } else if (lowerKey.includes('city')) {
          if (!contact.address) contact.address = {};
          contact.address.city = value;
        } else if (lowerKey.includes('state') || lowerKey.includes('province')) {
          if (!contact.address) contact.address = {};
          contact.address.state = value;
        } else if (lowerKey.includes('postal') || lowerKey.includes('zip')) {
          if (!contact.address) contact.address = {};
          contact.address.postalCode = value;
        } else if (lowerKey.includes('country')) {
          if (!contact.address) contact.address = {};
          contact.address.country = value;
        }
      }
    }

    return record;
  }

  private parseDate(dateString: string): Date {
    // Handle various date formats
    const cleanDate = dateString.replace(/[^\d\-\/\.\s:]/g, '').trim();
    
    // Try different date formats
    const formats = [
      /(\d{4})-(\d{2})-(\d{2})/,  // YYYY-MM-DD
      /(\d{2})\/(\d{2})\/(\d{4})/, // MM/DD/YYYY
      /(\d{2})\.(\d{2})\.(\d{4})/, // DD.MM.YYYY
      /(\d{4})(\d{2})(\d{2})/      // YYYYMMDD
    ];

    for (const format of formats) {
      const match = cleanDate.match(format);
      if (match) {
        if (format === formats[0] || format === formats[3]) {
          // YYYY-MM-DD or YYYYMMDD
          return new Date(parseInt(match[1]), parseInt(match[2]) - 1, parseInt(match[3]));
        } else if (format === formats[1]) {
          // MM/DD/YYYY
          return new Date(parseInt(match[3]), parseInt(match[1]) - 1, parseInt(match[2]));
        } else if (format === formats[2]) {
          // DD.MM.YYYY
          return new Date(parseInt(match[3]), parseInt(match[2]) - 1, parseInt(match[1]));
        }
      }
    }

    // Fallback to Date constructor
    return new Date(dateString);
  }

  private calculateInsights(record: WhoisRecord, options: WhoisScanOptions): any {
    const now = new Date();
    const msPerDay = 24 * 60 * 60 * 1000;
    
    const daysUntilExpiration = Math.ceil((record.expirationDate.getTime() - now.getTime()) / msPerDay);
    const domainAge = Math.ceil((now.getTime() - record.registrationDate.getTime()) / msPerDay);
    const warningDays = options.daysBeforeExpirationWarning || 30;

    return {
      daysUntilExpiration,
      hasPrivacyProtection: this.checkPrivacyProtection(record),
      registrarReputation: this.assessRegistrarReputation(record.registrar),
      domainAge,
      isExpired: daysUntilExpiration < 0,
      isExpiringSoon: daysUntilExpiration > 0 && daysUntilExpiration <= warningDays
    };
  }

  private checkPrivacyProtection(record: WhoisRecord): boolean {
    const privacyIndicators = [
      'privacy', 'protected', 'whoisguard', 'domains by proxy', 'perfect privacy',
      'contact privacy', 'private registration', 'redacted for privacy'
    ];

    const checkText = (text: string | undefined): boolean => {
      if (!text) return false;
      const lowerText = text.toLowerCase();
      return privacyIndicators.some(indicator => lowerText.includes(indicator));
    };

    return checkText(record.registrant.name) ||
           checkText(record.registrant.organization) ||
           checkText(record.registrant.email) ||
           checkText(record.admin.name) ||
           checkText(record.admin.organization) ||
           checkText(record.admin.email) ||
           checkText(record.tech.name) ||
           checkText(record.tech.organization) ||
           checkText(record.tech.email);
  }

  private assessRegistrarReputation(registrar: string): 'good' | 'neutral' | 'poor' | 'unknown' {
    if (!registrar) return 'unknown';

    const lowerRegistrar = registrar.toLowerCase();
    
    if (this.trustedRegistrars.some(trusted => lowerRegistrar.includes(trusted.toLowerCase()))) {
      return 'good';
    }

    // Check for known problematic registrars
    const problematicRegistrars = [
      'webnic', 'publicdomainregistry', 'bizcn', 'xinnet'
    ];

    if (problematicRegistrars.some(problematic => lowerRegistrar.includes(problematic))) {
      return 'poor';
    }

    return 'neutral';
  }

  private async findRelatedDomains(domain: string, record?: WhoisRecord): Promise<string[]> {
    const relatedDomains: string[] = [];

    if (!record) return relatedDomains;

    try {
      // Look for domains with same registrant email
      if (record.registrant.email && !this.checkPrivacyProtection(record)) {
        // In a real implementation, you'd query a reverse WHOIS service
        // For now, we'll return an empty array
      }

      // Look for domains on same nameservers
      if (record.nameservers.length > 0) {
        // In a real implementation, you'd query for domains using the same nameservers
      }

      // Look for similar domain names
      const baseDomain = domain.split('.')[0];
      const tld = domain.split('.').slice(1).join('.');
      
      const variations = [
        `www.${domain}`,
        `mail.${domain}`,
        `ftp.${domain}`,
        `${baseDomain}s.${tld}`,
        `${baseDomain}-mail.${tld}`,
        `${baseDomain}-www.${tld}`
      ];

      // In a real implementation, you'd check if these variations are registered
      
    } catch (error) {
      console.error('Error finding related domains:', error);
    }

    return relatedDomains;
  }

  private analyzeVulnerabilities(record?: WhoisRecord, insights?: any, options?: WhoisScanOptions): WhoisVulnerability[] {
    const vulnerabilities: WhoisVulnerability[] = [];

    if (!record || !insights) return vulnerabilities;

    // Check for expired domain
    if (insights.isExpired) {
      vulnerabilities.push({
        id: `whois-expired-${Date.now()}`,
        title: 'Domain Expired',
        description: 'The domain has expired and may be available for registration by attackers',
        severity: 'critical',
        category: 'Domain Management',
        recommendation: 'Renew the domain immediately to prevent takeover'
      });
    }

    // Check for expiring domain
    if (insights.isExpiringSoon) {
      vulnerabilities.push({
        id: `whois-expiring-${Date.now()}`,
        title: 'Domain Expiring Soon',
        description: `Domain expires in ${insights.daysUntilExpiration} days`,
        severity: 'high',
        category: 'Domain Management',
        recommendation: 'Renew the domain before expiration to prevent service disruption'
      });
    }

    // Check for missing privacy protection
    if (!insights.hasPrivacyProtection && options?.checkPrivacy) {
      vulnerabilities.push({
        id: `whois-no-privacy-${Date.now()}`,
        title: 'No Privacy Protection',
        description: 'Domain registration information is publicly visible',
        severity: 'low',
        category: 'Privacy',
        recommendation: 'Consider enabling WHOIS privacy protection to hide personal information'
      });
    }

    // Check for poor registrar reputation
    if (insights.registrarReputation === 'poor') {
      vulnerabilities.push({
        id: `whois-poor-registrar-${Date.now()}`,
        title: 'Poor Registrar Reputation',
        description: 'Domain is registered with a registrar known for poor security practices',
        severity: 'medium',
        category: 'Domain Management',
        recommendation: 'Consider transferring to a more reputable registrar',
        evidence: `Registrar: ${record.registrar}`
      });
    }

    // Check for very new domain
    if (insights.domainAge < 30) {
      vulnerabilities.push({
        id: `whois-new-domain-${Date.now()}`,
        title: 'Very New Domain',
        description: `Domain was registered only ${insights.domainAge} days ago`,
        severity: 'info',
        category: 'Domain Age',
        recommendation: 'New domains may be associated with malicious activity. Verify legitimacy.',
        evidence: `Registration date: ${record.registrationDate.toDateString()}`
      });
    }

    // Check for missing DNSSEC
    if (!record.dnssec) {
      vulnerabilities.push({
        id: `whois-no-dnssec-${Date.now()}`,
        title: 'DNSSEC Not Enabled',
        description: 'Domain does not have DNSSEC enabled according to WHOIS data',
        severity: 'medium',
        category: 'DNS Security',
        recommendation: 'Enable DNSSEC to protect against DNS spoofing attacks'
      });
    }

    // Check for suspicious status codes
    const suspiciousStatuses = ['clientHold', 'serverHold', 'pendingDelete', 'redemptionPeriod'];
    const foundSuspiciousStatus = record.status.find(status => 
      suspiciousStatuses.some(suspicious => status.toLowerCase().includes(suspicious.toLowerCase()))
    );

    if (foundSuspiciousStatus) {
      vulnerabilities.push({
        id: `whois-suspicious-status-${Date.now()}`,
        title: 'Suspicious Domain Status',
        description: 'Domain has a suspicious status that may indicate problems',
        severity: 'high',
        category: 'Domain Status',
        recommendation: 'Contact registrar to resolve domain status issues',
        evidence: `Status: ${foundSuspiciousStatus}`
      });
    }

    // Check for missing contact information
    if (!record.registrant.email && !insights.hasPrivacyProtection) {
      vulnerabilities.push({
        id: `whois-missing-contact-${Date.now()}`,
        title: 'Missing Contact Information',
        description: 'Domain registration lacks proper contact information',
        severity: 'medium',
        category: 'Contact Information',
        recommendation: 'Ensure proper contact information is provided for domain registration'
      });
    }

    return vulnerabilities;
  }
}
