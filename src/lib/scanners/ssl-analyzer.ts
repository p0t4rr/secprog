import * as tls from 'tls';
import * as crypto from 'crypto';
import { URL } from 'url';

export interface SSLScanOptions {
  checkCertificate: boolean;
  checkProtocols: boolean;
  checkCiphers: boolean;
  checkVulnerabilities: boolean;
  timeout?: number;
}

export interface SSLCertificate {
  subject: {
    commonName: string;
    organization?: string;
    organizationalUnit?: string;
    locality?: string;
    state?: string;
    country?: string;
  };
  issuer: {
    commonName: string;
    organization?: string;
    organizationalUnit?: string;
    locality?: string;
    state?: string;
    country?: string;
  };
  validFrom: Date;
  validTo: Date;
  fingerprint: string;
  fingerprintSha256: string;
  serialNumber: string;
  version: number;
  signatureAlgorithm: string;
  publicKeyAlgorithm: string;
  publicKeySize: number;
  subjectAltNames: string[];
  keyUsage: string[];
  extendedKeyUsage: string[];
  isCA: boolean;
  isSelfSigned: boolean;
  chainLength: number;
}

export interface SSLVulnerability {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  category: string;
  cvss?: number;
  cve?: string;
  recommendation: string;
}

export interface SSLScanResult {
  target: string;
  port: number;
  startTime: Date;
  endTime: Date;
  duration: number;
  isSecure: boolean;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
  certificate?: SSLCertificate;
  supportedProtocols: Array<{
    version: string;
    supported: boolean;
    deprecated: boolean;
  }>;
  supportedCiphers: Array<{
    name: string;
    strength: 'strong' | 'weak' | 'insecure';
    keySize: number;
    protocol: string;
  }>;
  vulnerabilities: SSLVulnerability[];
  configuration: {
    supportsHSTS: boolean;
    supportsOCSP: boolean;
    supportsSCT: boolean;
    supportsSessionResumption: boolean;
    supportsSessionTickets: boolean;
    supportsPFS: boolean; // Perfect Forward Secrecy
    supportsALPN: boolean; // Application Layer Protocol Negotiation
    supportsSNI: boolean; // Server Name Indication
  };
  trustChain: Array<{
    subject: string;
    issuer: string;
    validFrom: Date;
    validTo: Date;
    trusted: boolean;
  }>;
}

export class SSLAnalyzer {
  async analyzeTarget(target: string, options: SSLScanOptions): Promise<SSLScanResult> {
    const startTime = new Date();
    const urlObj = new URL(target);
    const hostname = urlObj.hostname;
    const port = parseInt(urlObj.port) || 443;

    console.log(`Starting SSL/TLS analysis for: ${hostname}:${port}`);

    try {
      const result: SSLScanResult = {
        target: hostname,
        port,
        startTime,
        endTime: new Date(),
        duration: 0,
        isSecure: false,
        grade: 'F',
        supportedProtocols: [],
        supportedCiphers: [],
        vulnerabilities: [],
        configuration: {
          supportsHSTS: false,
          supportsOCSP: false,
          supportsSCT: false,
          supportsSessionResumption: false,
          supportsSessionTickets: false,
          supportsPFS: false,
          supportsALPN: false,
          supportsSNI: false
        },
        trustChain: []
      };

      // Get certificate information
      if (options.checkCertificate) {
        result.certificate = await this.getCertificateInfo(hostname, port, options.timeout);
        result.trustChain = await this.getTrustChain(hostname, port);
      }

      // Check supported protocols
      if (options.checkProtocols) {
        result.supportedProtocols = await this.checkSupportedProtocols(hostname, port);
      }

      // Check supported ciphers
      if (options.checkCiphers) {
        result.supportedCiphers = await this.checkSupportedCiphers(hostname, port);
      }

      // Check for vulnerabilities
      if (options.checkVulnerabilities) {
        result.vulnerabilities = await this.checkVulnerabilities(hostname, port, result);
      }

      // Check configuration
      result.configuration = await this.checkConfiguration(hostname, port);

      // Calculate security grade
      result.grade = this.calculateSecurityGrade(result);
      result.isSecure = ['A+', 'A', 'B'].includes(result.grade);

      result.endTime = new Date();
      result.duration = result.endTime.getTime() - startTime.getTime();

      return result;

    } catch (error) {
      console.error('SSL analysis error:', error);
      throw new Error(`SSL analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async getCertificateInfo(hostname: string, port: number, timeout: number = 10000): Promise<SSLCertificate> {
    return new Promise((resolve, reject) => {
      const socket = tls.connect({
        host: hostname,
        port,
        servername: hostname,
        rejectUnauthorized: false,
        timeout
      });

      socket.on('secureConnect', () => {
        try {
          const cert = socket.getPeerCertificate(true);
          const x509 = socket.getPeerX509Certificate();
          
          if (!cert || !x509) {
            socket.destroy();
            reject(new Error('No certificate found'));
            return;
          }

          const certificate: SSLCertificate = {
            subject: this.parseCertificateSubject(cert.subject),
            issuer: this.parseCertificateSubject(cert.issuer),
            validFrom: new Date(cert.valid_from),
            validTo: new Date(cert.valid_to),
            fingerprint: cert.fingerprint,
            fingerprintSha256: cert.fingerprint256,
            serialNumber: cert.serialNumber,
            version: (cert as any).version || 3,
            signatureAlgorithm: (x509 as any).signatureAlgorithm || 'unknown',
            publicKeyAlgorithm: (x509.publicKey as any)?.asymmetricKeyType || 'unknown',
            publicKeySize: (x509.publicKey as any)?.asymmetricKeySize || 0,
            subjectAltNames: cert.subjectaltname ? cert.subjectaltname.split(', ').map(s => s.replace('DNS:', '')) : [],
            keyUsage: this.parseKeyUsage(cert),
            extendedKeyUsage: this.parseExtendedKeyUsage(cert),
            isCA: cert.ca || false,
            isSelfSigned: cert.issuer.CN === cert.subject.CN,
            chainLength: this.calculateChainLength(cert)
          };

          socket.destroy();
          resolve(certificate);
        } catch (error) {
          socket.destroy();
          reject(error);
        }
      });

      socket.on('error', (error) => {
        reject(error);
      });

      socket.on('timeout', () => {
        socket.destroy();
        reject(new Error('Connection timeout'));
      });
    });
  }

  private parseCertificateSubject(subject: any): any {
    return {
      commonName: subject.CN || '',
      organization: subject.O || '',
      organizationalUnit: subject.OU || '',
      locality: subject.L || '',
      state: subject.ST || '',
      country: subject.C || ''
    };
  }

  private parseKeyUsage(cert: any): string[] {
    // This would need to parse the actual certificate extensions
    // For now, return common key usages
    return ['Digital Signature', 'Key Encipherment'];
  }

  private parseExtendedKeyUsage(cert: any): string[] {
    // This would need to parse the actual certificate extensions
    return ['Server Authentication'];
  }

  private calculateChainLength(cert: any): number {
    let length = 1;
    let current = cert;
    
    while (current.issuerCertificate && current.issuerCertificate !== current) {
      length++;
      current = current.issuerCertificate;
    }
    
    return length;
  }

  private async getTrustChain(hostname: string, port: number): Promise<any[]> {
    return new Promise((resolve, reject) => {
      const socket = tls.connect({
        host: hostname,
        port,
        servername: hostname,
        rejectUnauthorized: false
      });

      socket.on('secureConnect', () => {
        try {
          const cert = socket.getPeerCertificate(true);
          const chain: any[] = [];
          
          let current = cert;
          while (current) {
            chain.push({
              subject: current.subject.CN || 'Unknown',
              issuer: current.issuer.CN || 'Unknown',
              validFrom: new Date(current.valid_from),
              validTo: new Date(current.valid_to),
              trusted: !current.ca // Simplified trust check
            });
            
            current = current.issuerCertificate;
            if (current === cert) break; // Prevent infinite loop
          }

          socket.destroy();
          resolve(chain);
        } catch (error) {
          socket.destroy();
          reject(error);
        }
      });

      socket.on('error', (error) => {
        reject(error);
      });
    });
  }

  private async checkSupportedProtocols(hostname: string, port: number): Promise<any[]> {
    const protocols = [
      { version: 'SSLv2', secureProtocol: 'SSLv2_method', deprecated: true },
      { version: 'SSLv3', secureProtocol: 'SSLv3_method', deprecated: true },
      { version: 'TLSv1.0', secureProtocol: 'TLSv1_method', deprecated: true },
      { version: 'TLSv1.1', secureProtocol: 'TLSv1_1_method', deprecated: true },
      { version: 'TLSv1.2', secureProtocol: 'TLSv1_2_method', deprecated: false },
      { version: 'TLSv1.3', secureProtocol: 'TLSv1_3_method', deprecated: false }
    ];

    const results = [];

    for (const protocol of protocols) {
      try {
        const supported = await this.testProtocol(hostname, port, protocol.secureProtocol);
        results.push({
          version: protocol.version,
          supported,
          deprecated: protocol.deprecated
        });
      } catch (error) {
        results.push({
          version: protocol.version,
          supported: false,
          deprecated: protocol.deprecated
        });
      }
    }

    return results;
  }

  private async testProtocol(hostname: string, port: number, secureProtocol: string): Promise<boolean> {
    return new Promise((resolve) => {
      try {
        const socket = tls.connect({
          host: hostname,
          port,
          servername: hostname,
          secureProtocol: secureProtocol as any,
          rejectUnauthorized: false,
          timeout: 5000
        });

        socket.on('secureConnect', () => {
          socket.destroy();
          resolve(true);
        });

        socket.on('error', () => {
          resolve(false);
        });

        socket.on('timeout', () => {
          socket.destroy();
          resolve(false);
        });
      } catch (error) {
        resolve(false);
      }
    });
  }

  private async checkSupportedCiphers(hostname: string, port: number): Promise<any[]> {
    return new Promise((resolve, reject) => {
      const socket = tls.connect({
        host: hostname,
        port,
        servername: hostname,
        rejectUnauthorized: false
      });

      socket.on('secureConnect', () => {
        try {
          const cipher = socket.getCipher();
          const protocol = socket.getProtocol();
          
          if (cipher) {
            const cipherInfo = {
              name: cipher.name,
              strength: this.categorizeCipherStrength(cipher.name),
              keySize: this.extractKeySize(cipher.name),
              protocol: protocol || 'unknown'
            };

            socket.destroy();
            resolve([cipherInfo]); // In a real implementation, you'd test multiple ciphers
          } else {
            socket.destroy();
            resolve([]);
          }
        } catch (error) {
          socket.destroy();
          reject(error);
        }
      });

      socket.on('error', (error) => {
        reject(error);
      });
    });
  }

  private categorizeCipherStrength(cipherName: string): 'strong' | 'weak' | 'insecure' {
    const strongCiphers = ['AES256-GCM', 'AES128-GCM', 'CHACHA20-POLY1305'];
    const weakCiphers = ['AES256-CBC', 'AES128-CBC', '3DES'];
    const insecureCiphers = ['RC4', 'DES', 'NULL'];

    if (strongCiphers.some(cipher => cipherName.includes(cipher))) {
      return 'strong';
    } else if (insecureCiphers.some(cipher => cipherName.includes(cipher))) {
      return 'insecure';
    } else {
      return 'weak';
    }
  }

  private extractKeySize(cipherName: string): number {
    const match = cipherName.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  }

  private async checkVulnerabilities(hostname: string, port: number, scanResult: SSLScanResult): Promise<SSLVulnerability[]> {
    const vulnerabilities: SSLVulnerability[] = [];

    // Check for expired certificate
    if (scanResult.certificate && scanResult.certificate.validTo < new Date()) {
      vulnerabilities.push({
        id: `ssl-expired-cert-${Date.now()}`,
        title: 'Expired SSL Certificate',
        description: 'The SSL certificate has expired',
        severity: 'critical',
        category: 'Certificate',
        cvss: 9.0,
        recommendation: 'Renew the SSL certificate immediately'
      });
    }

    // Check for weak certificate signature
    if (scanResult.certificate && scanResult.certificate.signatureAlgorithm.includes('SHA1')) {
      vulnerabilities.push({
        id: `ssl-weak-signature-${Date.now()}`,
        title: 'Weak Certificate Signature Algorithm',
        description: 'Certificate uses SHA-1 signature algorithm',
        severity: 'medium',
        category: 'Certificate',
        cvss: 5.3,
        recommendation: 'Use certificates with SHA-256 or stronger signature algorithms'
      });
    }

    // Check for small key size
    if (scanResult.certificate && scanResult.certificate.publicKeySize < 2048) {
      vulnerabilities.push({
        id: `ssl-small-key-${Date.now()}`,
        title: 'Small Public Key Size',
        description: `Certificate uses ${scanResult.certificate.publicKeySize}-bit key`,
        severity: 'high',
        category: 'Certificate',
        cvss: 7.5,
        recommendation: 'Use certificates with at least 2048-bit RSA keys or 256-bit ECC keys'
      });
    }

    // Check for deprecated protocols
    const deprecatedProtocols = scanResult.supportedProtocols.filter(p => p.deprecated && p.supported);
    if (deprecatedProtocols.length > 0) {
      vulnerabilities.push({
        id: `ssl-deprecated-protocols-${Date.now()}`,
        title: 'Deprecated SSL/TLS Protocols Supported',
        description: `Server supports deprecated protocols: ${deprecatedProtocols.map(p => p.version).join(', ')}`,
        severity: 'high',
        category: 'Protocol',
        cvss: 7.5,
        recommendation: 'Disable support for SSLv2, SSLv3, TLS 1.0, and TLS 1.1'
      });
    }

    // Check for weak ciphers
    const weakCiphers = scanResult.supportedCiphers.filter(c => c.strength === 'weak' || c.strength === 'insecure');
    if (weakCiphers.length > 0) {
      vulnerabilities.push({
        id: `ssl-weak-ciphers-${Date.now()}`,
        title: 'Weak Cipher Suites Supported',
        description: `Server supports weak cipher suites: ${weakCiphers.map(c => c.name).join(', ')}`,
        severity: 'medium',
        category: 'Cipher',
        cvss: 5.3,
        recommendation: 'Disable weak cipher suites and use only strong, modern ciphers'
      });
    }

    // Check for missing HSTS
    if (!scanResult.configuration.supportsHSTS) {
      vulnerabilities.push({
        id: `ssl-missing-hsts-${Date.now()}`,
        title: 'Missing HTTP Strict Transport Security (HSTS)',
        description: 'Server does not implement HSTS',
        severity: 'medium',
        category: 'Configuration',
        cvss: 5.3,
        recommendation: 'Implement HSTS header to prevent protocol downgrade attacks'
      });
    }

    // Check for self-signed certificate
    if (scanResult.certificate && scanResult.certificate.isSelfSigned) {
      vulnerabilities.push({
        id: `ssl-self-signed-${Date.now()}`,
        title: 'Self-Signed Certificate',
        description: 'Server uses a self-signed certificate',
        severity: 'medium',
        category: 'Certificate',
        cvss: 5.3,
        recommendation: 'Use a certificate issued by a trusted Certificate Authority'
      });
    }

    return vulnerabilities;
  }

  private async checkConfiguration(hostname: string, port: number): Promise<any> {
    const config = {
      supportsHSTS: false,
      supportsOCSP: false,
      supportsSCT: false,
      supportsSessionResumption: false,
      supportsSessionTickets: false,
      supportsPFS: false,
      supportsALPN: false,
      supportsSNI: false
    };

    try {
      // Check HSTS by making an HTTP request
      config.supportsHSTS = await this.checkHSTS(hostname);
      
      // Check other configurations through TLS connection
      const tlsConfig = await this.getTLSConfiguration(hostname, port);
      Object.assign(config, tlsConfig);
    } catch (error) {
      console.error('Configuration check error:', error);
    }

    return config;
  }

  private async checkHSTS(hostname: string): Promise<boolean> {
    try {
      const response = await fetch(`https://${hostname}`, { 
        method: 'HEAD',
        signal: AbortSignal.timeout(5000)
      });
      return response.headers.has('strict-transport-security');
    } catch (error) {
      return false;
    }
  }

  private async getTLSConfiguration(hostname: string, port: number): Promise<any> {
    return new Promise((resolve) => {
      const socket = tls.connect({
        host: hostname,
        port,
        servername: hostname,
        rejectUnauthorized: false
      });

      socket.on('secureConnect', () => {
        try {
          const session = socket.getSession();
          const cipher = socket.getCipher();
          
          const config = {
            supportsSessionResumption: !!session,
            supportsPFS: this.checkPFS(cipher?.name || ''),
            supportsSNI: true, // If we got here with servername, SNI is supported
            supportsALPN: !!socket.alpnProtocol
          };

          socket.destroy();
          resolve(config);
        } catch (error) {
          socket.destroy();
          resolve({
            supportsSessionResumption: false,
            supportsPFS: false,
            supportsSNI: false,
            supportsALPN: false
          });
        }
      });

      socket.on('error', () => {
        resolve({
          supportsSessionResumption: false,
          supportsPFS: false,
          supportsSNI: false,
          supportsALPN: false
        });
      });
    });
  }

  private checkPFS(cipherName: string): boolean {
    // Perfect Forward Secrecy is provided by ephemeral key exchange methods
    return cipherName.includes('ECDHE') || cipherName.includes('DHE');
  }

  private calculateSecurityGrade(result: SSLScanResult): 'A+' | 'A' | 'B' | 'C' | 'D' | 'F' {
    let score = 100;

    // Certificate issues
    if (result.certificate) {
      if (result.certificate.validTo < new Date()) {
        score -= 50; // Expired certificate
      }
      if (result.certificate.isSelfSigned) {
        score -= 20;
      }
      if (result.certificate.publicKeySize < 2048) {
        score -= 30;
      }
      if (result.certificate.signatureAlgorithm.includes('SHA1')) {
        score -= 20;
      }
    }

    // Protocol issues
    const deprecatedProtocols = result.supportedProtocols.filter(p => p.deprecated && p.supported);
    score -= deprecatedProtocols.length * 15;

    // Cipher issues
    const weakCiphers = result.supportedCiphers.filter(c => c.strength === 'weak');
    const insecureCiphers = result.supportedCiphers.filter(c => c.strength === 'insecure');
    score -= weakCiphers.length * 10;
    score -= insecureCiphers.length * 20;

    // Configuration issues
    if (!result.configuration.supportsHSTS) score -= 5;
    if (!result.configuration.supportsPFS) score -= 10;

    // Grade assignment
    if (score >= 95) return 'A+';
    if (score >= 80) return 'A';
    if (score >= 65) return 'B';
    if (score >= 50) return 'C';
    if (score >= 35) return 'D';
    return 'F';
  }
}
