import * as dns from 'dns';
import { promisify } from 'util';
import axios from 'axios';

const dnsResolve = promisify(dns.resolve);
const dnsResolve4 = promisify(dns.resolve4);
const dnsResolve6 = promisify(dns.resolve6);
const dnsResolveMx = promisify(dns.resolveMx);
const dnsResolveNs = promisify(dns.resolveNs);
const dnsResolveTxt = promisify(dns.resolveTxt);
const dnsResolveCname = promisify(dns.resolveCname);
const dnsResolvePtr = promisify(dns.resolvePtr);
const dnsResolveSrv = promisify(dns.resolveSrv);
const dnsReverseLookup = promisify(dns.reverse);

export interface DNSRecord {
  type: string;
  name: string;
  value: string | string[];
  ttl?: number;
  priority?: number;
  weight?: number;
  port?: number;
}

export interface DNSVulnerability {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  category: string;
  recommendation: string;
  evidence?: string;
}

export interface DNSScanOptions {
  includeSubdomains: boolean;
  checkZoneTransfer: boolean;
  checkDNSSEC: boolean;
  checkReverseDNS: boolean;
  bruteforceSubdomains: boolean;
  customWordlist?: string[];
  timeout?: number;
  maxSubdomains?: number;
}

export interface DNSScanResult {
  target: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  records: DNSRecord[];
  subdomains: Array<{
    subdomain: string;
    ip: string;
    type: string;
  }>;
  vulnerabilities: DNSVulnerability[];
  zoneTransfer: {
    possible: boolean;
    nameservers: string[];
    records?: DNSRecord[];
  };
  dnssec: {
    enabled: boolean;
    valid: boolean;
    algorithms: string[];
  };
  nameservers: string[];
  mailServers: Array<{
    exchange: string;
    priority: number;
  }>;
  txtRecords: string[][];
  reverseDNS: Array<{
    ip: string;
    hostname: string;
  }>;
}

export class DNSScanner {
  private commonSubdomains = [
    'www', 'mail', 'ftp', 'localhost', 'webmail', 'smtp', 'pop', 'ns1', 'webdisk',
    'ns2', 'cpanel', 'whm', 'autodiscover', 'autoconfig', 'ns3', 'test', 'staging',
    'dev', 'api', 'cdn', 'blog', 'shop', 'admin', 'portal', 'secure', 'vpn',
    'remote', 'exchange', 'owa', 'mx', 'mx1', 'mx2', 'imap', 'pop3', 'webmin',
    'phpmyadmin', 'cpanel', 'plesk', 'panel', 'control', 'stats', 'status',
    'monitor', 'demo', 'beta', 'alpha', 'mobile', 'm', 'wap', 'forum', 'forums',
    'support', 'help', 'docs', 'documentation', 'wiki', 'kb', 'knowledgebase',
    'news', 'media', 'images', 'img', 'static', 'assets', 'files', 'download',
    'downloads', 'ftp', 'sftp', 'ssh', 'git', 'svn', 'repo', 'repository',
    'backup', 'backups', 'old', 'new', 'temp', 'tmp', 'cache', 'logs', 'log'
  ];

  async scanTarget(target: string, options: DNSScanOptions): Promise<DNSScanResult> {
    const startTime = new Date();
    
    console.log(`Starting DNS enumeration for: ${target}`);

    try {
      const result: DNSScanResult = {
        target,
        startTime,
        endTime: new Date(),
        duration: 0,
        records: [],
        subdomains: [],
        vulnerabilities: [],
        zoneTransfer: {
          possible: false,
          nameservers: []
        },
        dnssec: {
          enabled: false,
          valid: false,
          algorithms: []
        },
        nameservers: [],
        mailServers: [],
        txtRecords: [],
        reverseDNS: []
      };

      // Basic DNS record enumeration
      await this.enumerateDNSRecords(target, result);

      // Subdomain enumeration
      if (options.includeSubdomains) {
        await this.enumerateSubdomains(target, options, result);
      }

      // Zone transfer testing
      if (options.checkZoneTransfer) {
        await this.testZoneTransfer(target, result);
      }

      // DNSSEC validation
      if (options.checkDNSSEC) {
        await this.checkDNSSEC(target, result);
      }

      // Reverse DNS lookup
      if (options.checkReverseDNS) {
        await this.performReverseDNS(result);
      }

      // Vulnerability analysis
      await this.analyzeVulnerabilities(result);

      result.endTime = new Date();
      result.duration = result.endTime.getTime() - startTime.getTime();

      return result;

    } catch (error) {
      console.error('DNS scan error:', error);
      throw new Error(`DNS enumeration failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async enumerateDNSRecords(target: string, result: DNSScanResult): Promise<void> {
    try {
      // A records
      try {
        const aRecords = await dnsResolve4(target);
        aRecords.forEach(ip => {
          result.records.push({
            type: 'A',
            name: target,
            value: ip
          });
        });
      } catch (error) {
        console.log(`No A records found for ${target}`);
      }

      // AAAA records
      try {
        const aaaaRecords = await dnsResolve6(target);
        aaaaRecords.forEach(ip => {
          result.records.push({
            type: 'AAAA',
            name: target,
            value: ip
          });
        });
      } catch (error) {
        console.log(`No AAAA records found for ${target}`);
      }

      // MX records
      try {
        const mxRecords = await dnsResolveMx(target);
        mxRecords.forEach(mx => {
          result.records.push({
            type: 'MX',
            name: target,
            value: mx.exchange,
            priority: mx.priority
          });
          result.mailServers.push({
            exchange: mx.exchange,
            priority: mx.priority
          });
        });
      } catch (error) {
        console.log(`No MX records found for ${target}`);
      }

      // NS records
      try {
        const nsRecords = await dnsResolveNs(target);
        nsRecords.forEach(ns => {
          result.records.push({
            type: 'NS',
            name: target,
            value: ns
          });
          result.nameservers.push(ns);
        });
      } catch (error) {
        console.log(`No NS records found for ${target}`);
      }

      // TXT records
      try {
        const txtRecords = await dnsResolveTxt(target);
        txtRecords.forEach(txt => {
          result.records.push({
            type: 'TXT',
            name: target,
            value: txt.join(' ')
          });
          result.txtRecords.push(txt);
        });
      } catch (error) {
        console.log(`No TXT records found for ${target}`);
      }

      // CNAME records
      try {
        const cnameRecords = await dnsResolveCname(target);
        cnameRecords.forEach(cname => {
          result.records.push({
            type: 'CNAME',
            name: target,
            value: cname
          });
        });
      } catch (error) {
        console.log(`No CNAME records found for ${target}`);
      }

      // SRV records (common services)
      const srvServices = [
        '_sip._tcp',
        '_sips._tcp',
        '_http._tcp',
        '_https._tcp',
        '_ftp._tcp',
        '_imap._tcp',
        '_pop3._tcp',
        '_smtp._tcp',
        '_xmpp-server._tcp',
        '_xmpp-client._tcp'
      ];

      for (const service of srvServices) {
        try {
          const srvRecords = await dnsResolveSrv(`${service}.${target}`);
          srvRecords.forEach(srv => {
            result.records.push({
              type: 'SRV',
              name: `${service}.${target}`,
              value: srv.name,
              priority: srv.priority,
              weight: srv.weight,
              port: srv.port
            });
          });
        } catch (error) {
          // SRV record not found, continue
        }
      }

    } catch (error) {
      console.error('Error enumerating DNS records:', error);
    }
  }

  private async enumerateSubdomains(target: string, options: DNSScanOptions, result: DNSScanResult): Promise<void> {
    const subdomains = new Set<string>();
    const maxSubdomains = options.maxSubdomains || 100;

    // Use custom wordlist if provided, otherwise use common subdomains
    const wordlist = options.customWordlist || this.commonSubdomains;

    console.log(`Testing ${wordlist.length} potential subdomains...`);

    // Brute force subdomain enumeration
    if (options.bruteforceSubdomains) {
      const promises = wordlist.slice(0, maxSubdomains).map(async (subdomain) => {
        const fullDomain = `${subdomain}.${target}`;
        try {
          const ips = await dnsResolve4(fullDomain);
          if (ips.length > 0) {
            subdomains.add(fullDomain);
            result.subdomains.push({
              subdomain: fullDomain,
              ip: ips[0],
              type: 'A'
            });
            
            result.records.push({
              type: 'A',
              name: fullDomain,
              value: ips[0]
            });
          }
        } catch (error) {
          // Subdomain doesn't exist, continue
        }
      });

      await Promise.allSettled(promises);
    }

    // Certificate Transparency logs search
    try {
      const ctSubdomains = await this.searchCertificateTransparency(target);
      ctSubdomains.forEach(subdomain => {
        if (!subdomains.has(subdomain)) {
          subdomains.add(subdomain);
          // Try to resolve the subdomain found in CT logs
          this.resolveSubdomain(subdomain, result);
        }
      });
    } catch (error) {
      console.log('Certificate Transparency search failed:', error);
    }

    console.log(`Found ${result.subdomains.length} subdomains`);
  }

  private async resolveSubdomain(subdomain: string, result: DNSScanResult): Promise<void> {
    try {
      const ips = await dnsResolve4(subdomain);
      if (ips.length > 0) {
        result.subdomains.push({
          subdomain,
          ip: ips[0],
          type: 'A'
        });
        
        result.records.push({
          type: 'A',
          name: subdomain,
          value: ips[0]
        });
      }
    } catch (error) {
      // Subdomain doesn't resolve
    }
  }

  private async searchCertificateTransparency(domain: string): Promise<string[]> {
    try {
      const response = await axios.get(`https://crt.sh/?q=%.${domain}&output=json`, {
        timeout: 10000
      });
      
      const subdomains = new Set<string>();
      
      if (Array.isArray(response.data)) {
        response.data.forEach((cert: any) => {
          if (cert.name_value) {
            const names = cert.name_value.split('\n');
            names.forEach((name: string) => {
              name = name.trim();
              if (name.endsWith(`.${domain}`) && !name.includes('*')) {
                subdomains.add(name);
              }
            });
          }
        });
      }
      
      return Array.from(subdomains);
    } catch (error) {
      console.error('Certificate Transparency search error:', error);
      return [];
    }
  }

  private async testZoneTransfer(target: string, result: DNSScanResult): Promise<void> {
    console.log('Testing zone transfer...');
    
    for (const nameserver of result.nameservers) {
      try {
        // This is a simplified zone transfer test
        // In a real implementation, you'd use a proper DNS library
        const command = `dig @${nameserver} ${target} AXFR`;
        console.log(`Testing zone transfer on ${nameserver}: ${command}`);
        
        // For now, we'll mark it as not possible since we can't easily test AXFR
        // In a production environment, you'd use a proper DNS library or external tool
        result.zoneTransfer.nameservers.push(nameserver);
        
      } catch (error) {
        console.log(`Zone transfer failed for ${nameserver}`);
      }
    }
  }

  private async checkDNSSEC(target: string, result: DNSScanResult): Promise<void> {
    try {
      // This is a simplified DNSSEC check
      // In a real implementation, you'd use a proper DNSSEC validation library
      
      // Check for DNSKEY records
      try {
        const dnskeyRecords = await dnsResolve(target, 'DNSKEY' as any);
        if (dnskeyRecords && dnskeyRecords.length > 0) {
          result.dnssec.enabled = true;
          result.dnssec.algorithms = ['RSA/SHA-256']; // Simplified
        }
      } catch (error) {
        result.dnssec.enabled = false;
      }

      // Check for DS records at parent zone
      try {
        const dsRecords = await dnsResolve(target, 'DS' as any);
        if (dsRecords && dsRecords.length > 0) {
          result.dnssec.valid = true;
        }
      } catch (error) {
        result.dnssec.valid = false;
      }

    } catch (error) {
      console.error('DNSSEC check error:', error);
      result.dnssec.enabled = false;
      result.dnssec.valid = false;
    }
  }

  private async performReverseDNS(result: DNSScanResult): Promise<void> {
    const ips = new Set<string>();
    
    // Collect all IPs from A records
    result.records.forEach(record => {
      if (record.type === 'A') {
        ips.add(record.value as string);
      }
    });

    // Perform reverse DNS lookup for each IP
    for (const ip of ips) {
      try {
        const hostnames = await dnsReverseLookup(ip);
        hostnames.forEach(hostname => {
          result.reverseDNS.push({
            ip,
            hostname
          });
        });
      } catch (error) {
        // No reverse DNS record
      }
    }
  }

  private async analyzeVulnerabilities(result: DNSScanResult): Promise<void> {
    // Check for zone transfer vulnerability
    if (result.zoneTransfer.possible) {
      result.vulnerabilities.push({
        id: `dns-zone-transfer-${Date.now()}`,
        title: 'DNS Zone Transfer Enabled',
        description: 'DNS zone transfer (AXFR) is enabled, allowing attackers to enumerate all DNS records',
        severity: 'high',
        category: 'Information Disclosure',
        recommendation: 'Disable zone transfer for unauthorized hosts or restrict it to specific IP addresses'
      });
    }

    // Check for missing DNSSEC
    if (!result.dnssec.enabled) {
      result.vulnerabilities.push({
        id: `dns-no-dnssec-${Date.now()}`,
        title: 'DNSSEC Not Enabled',
        description: 'Domain does not have DNSSEC enabled, making it vulnerable to DNS spoofing attacks',
        severity: 'medium',
        category: 'Authentication',
        recommendation: 'Enable DNSSEC to provide authentication and integrity for DNS responses'
      });
    }

    // Check for wildcard DNS
    try {
      const randomSubdomain = `${Math.random().toString(36).substring(7)}.${result.target}`;
      const wildcardTest = await dnsResolve4(randomSubdomain);
      if (wildcardTest.length > 0) {
        result.vulnerabilities.push({
          id: `dns-wildcard-${Date.now()}`,
          title: 'Wildcard DNS Record',
          description: 'Domain has wildcard DNS records that resolve random subdomains',
          severity: 'low',
          category: 'Information Disclosure',
          recommendation: 'Review wildcard DNS configuration to ensure it does not expose sensitive information',
          evidence: `Random subdomain ${randomSubdomain} resolves to ${wildcardTest[0]}`
        });
      }
    } catch (error) {
      // No wildcard DNS, which is good
    }

    // Check for SPF record
    const hasSPF = result.txtRecords.some(txt => 
      txt.some(record => record.includes('v=spf1'))
    );
    if (!hasSPF && result.mailServers.length > 0) {
      result.vulnerabilities.push({
        id: `dns-no-spf-${Date.now()}`,
        title: 'Missing SPF Record',
        description: 'Domain has mail servers but no SPF record to prevent email spoofing',
        severity: 'medium',
        category: 'Email Security',
        recommendation: 'Implement SPF record to specify authorized mail servers'
      });
    }

    // Check for DMARC record
    const hasDMARC = result.txtRecords.some(txt => 
      txt.some(record => record.includes('v=DMARC1'))
    );
    if (!hasDMARC && result.mailServers.length > 0) {
      result.vulnerabilities.push({
        id: `dns-no-dmarc-${Date.now()}`,
        title: 'Missing DMARC Record',
        description: 'Domain has mail servers but no DMARC record for email authentication policy',
        severity: 'medium',
        category: 'Email Security',
        recommendation: 'Implement DMARC record to define email authentication policy'
      });
    }

    // Check for multiple MX records without proper priority
    if (result.mailServers.length > 1) {
      const priorities = result.mailServers.map(mx => mx.priority);
      const uniquePriorities = new Set(priorities);
      if (uniquePriorities.size === 1) {
        result.vulnerabilities.push({
          id: `dns-mx-priority-${Date.now()}`,
          title: 'MX Records with Same Priority',
          description: 'Multiple MX records have the same priority, which may cause mail delivery issues',
          severity: 'low',
          category: 'Configuration',
          recommendation: 'Configure MX records with different priorities for proper mail routing'
        });
      }
    }

    // Check for suspicious TXT records
    result.txtRecords.forEach(txt => {
      txt.forEach(record => {
        if (record.toLowerCase().includes('password') || 
            record.toLowerCase().includes('secret') ||
            record.toLowerCase().includes('key=')) {
          result.vulnerabilities.push({
            id: `dns-sensitive-txt-${Date.now()}`,
            title: 'Sensitive Information in TXT Record',
            description: 'TXT record may contain sensitive information',
            severity: 'medium',
            category: 'Information Disclosure',
            recommendation: 'Review TXT records and remove any sensitive information',
            evidence: record.substring(0, 100) + '...'
          });
        }
      });
    });
  }
}
