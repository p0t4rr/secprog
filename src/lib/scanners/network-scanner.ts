import { exec } from 'child_process';
import { promisify } from 'util';
import * as net from 'net';
import * as dns from 'dns';

const execAsync = promisify(exec);

export interface NetworkScanOptions {
  scanType: 'discovery' | 'vulnerability' | 'port' | 'full';
  portRange?: string;
  timing?: 'paranoid' | 'sneaky' | 'polite' | 'normal' | 'aggressive' | 'insane';
  excludeHosts?: string[];
  serviceDetection?: boolean;
  osDetection?: boolean;
  scriptScan?: boolean;
}

export interface NetworkScanResult {
  target: string;
  scanType: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  summary: {
    totalPorts: number;
    openPorts: number;
    closedPorts: number;
    filteredPorts: number;
  };
  openPorts: Array<{
    port: number;
    protocol: 'tcp' | 'udp';
    state: string;
    service?: string;
    version?: string;
    product?: string;
  }>;
  services: Array<{
    port: number;
    service: string;
    version: string;
    product: string;
    extraInfo?: string;
  }>;
  osInfo?: {
    name: string;
    accuracy: number;
    type: string;
    vendor: string;
    family: string;
  };
  vulnerabilities: Array<{
    id: string;
    title: string;
    severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
    description: string;
    port?: number;
    service?: string;
    cvss?: number;
    cve?: string;
  }>;
  hostInfo: {
    hostname?: string;
    ipAddress: string;
    macAddress?: string;
    vendor?: string;
    isUp: boolean;
    latency?: number;
  };
}

export class CustomNetworkScanner {
  private isNmapAvailable: boolean = false;

  constructor() {
    this.checkNmapAvailability();
  }

  private async checkNmapAvailability(): Promise<void> {
    try {
      await execAsync('nmap --version');
      this.isNmapAvailable = true;
      console.log('Nmap is available for advanced scanning');
    } catch (error) {
      this.isNmapAvailable = false;
      console.log('Nmap not available, using built-in scanner');
    }
  }

  async scanTarget(target: string, options: NetworkScanOptions): Promise<NetworkScanResult> {
    const startTime = new Date();
    
    try {
      let result: NetworkScanResult;

      if (this.isNmapAvailable && options.scanType !== 'discovery') {
        result = await this.nmapScan(target, options, startTime);
      } else {
        result = await this.builtInScan(target, options, startTime);
      }

      result.endTime = new Date();
      result.duration = result.endTime.getTime() - startTime.getTime();

      return result;
    } catch (error) {
      console.error('Network scan error:', error);
      throw new Error(`Network scan failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async nmapScan(target: string, options: NetworkScanOptions, startTime: Date): Promise<NetworkScanResult> {
    const nmapOptions = this.buildNmapOptions(options);
    const command = `nmap ${nmapOptions} ${target}`;
    
    console.log(`Executing nmap command: ${command}`);
    
    try {
      const { stdout, stderr } = await execAsync(command, { timeout: 300000 }); // 5 minute timeout
      
      if (stderr && !stderr.includes('Warning')) {
        console.warn('Nmap stderr:', stderr);
      }

      return this.parseNmapOutput(stdout, target, options.scanType, startTime);
    } catch (error) {
      console.error('Nmap execution error:', error);
      // Fallback to built-in scanner
      return this.builtInScan(target, options, startTime);
    }
  }

  private buildNmapOptions(options: NetworkScanOptions): string {
    let nmapOptions = [];

    // Scan type
    switch (options.scanType) {
      case 'discovery':
        nmapOptions.push('-sn'); // Ping scan only
        break;
      case 'port':
        nmapOptions.push('-sS'); // SYN scan
        break;
      case 'vulnerability':
        nmapOptions.push('-sS', '--script=vuln');
        break;
      case 'full':
        nmapOptions.push('-sS', '-sV', '-O', '--script=default,vuln');
        break;
    }

    // Port range
    if (options.portRange) {
      nmapOptions.push(`-p ${options.portRange}`);
    }

    // Timing
    if (options.timing) {
      const timingMap = {
        'paranoid': '-T0',
        'sneaky': '-T1',
        'polite': '-T2',
        'normal': '-T3',
        'aggressive': '-T4',
        'insane': '-T5'
      };
      nmapOptions.push(timingMap[options.timing]);
    }

    // Service detection
    if (options.serviceDetection) {
      nmapOptions.push('-sV');
    }

    // OS detection
    if (options.osDetection) {
      nmapOptions.push('-O');
    }

    // Script scan
    if (options.scriptScan) {
      nmapOptions.push('--script=default');
    }

    // Output format
    nmapOptions.push('-oX -'); // XML output to stdout

    return nmapOptions.join(' ');
  }

  private parseNmapOutput(output: string, target: string, scanType: string, startTime: Date): NetworkScanResult {
    // This is a simplified parser - in production, you'd want to use a proper XML parser
    const lines = output.split('\n');
    const openPorts: any[] = [];
    const services: any[] = [];
    const vulnerabilities: any[] = [];
    let hostInfo: any = { ipAddress: target, isUp: true };

    // Parse open ports
    for (const line of lines) {
      if (line.includes('/tcp') || line.includes('/udp')) {
        const match = line.match(/(\d+)\/(tcp|udp)\s+(\w+)\s+(.+)/);
        if (match) {
          const [, port, protocol, state, service] = match;
          openPorts.push({
            port: parseInt(port),
            protocol: protocol as 'tcp' | 'udp',
            state,
            service: service.split(' ')[0]
          });
        }
      }

      // Parse vulnerabilities from script output
      if (line.includes('VULNERABLE') || line.includes('CVE-')) {
        const vulnMatch = line.match(/CVE-(\d{4}-\d+)/);
        if (vulnMatch) {
          vulnerabilities.push({
            id: `vuln-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: `Vulnerability detected: ${vulnMatch[0]}`,
            severity: 'medium' as const,
            description: line.trim(),
            cve: vulnMatch[0]
          });
        }
      }
    }

    return {
      target,
      scanType,
      startTime,
      endTime: new Date(),
      duration: 0,
      summary: {
        totalPorts: openPorts.length + 1000,
        openPorts: openPorts.length,
        closedPorts: 1000 - openPorts.length,
        filteredPorts: 0
      },
      openPorts,
      services,
      vulnerabilities,
      hostInfo
    };
  }

  private async builtInScan(target: string, options: NetworkScanOptions, startTime: Date): Promise<NetworkScanResult> {
    console.log(`Starting built-in network scan for: ${target}`);
    
    const hostInfo = await this.getHostInfo(target);
    const openPorts = await this.scanPorts(target, options.portRange || '1-1000');
    const services = await this.detectServices(openPorts, target);
    const vulnerabilities = this.analyzeVulnerabilities(openPorts, services);

    return {
      target,
      scanType: options.scanType,
      startTime,
      endTime: new Date(),
      duration: 0,
      summary: {
        totalPorts: 1000,
        openPorts: openPorts.length,
        closedPorts: 1000 - openPorts.length,
        filteredPorts: 0
      },
      openPorts,
      services,
      vulnerabilities,
      hostInfo
    };
  }

  private async getHostInfo(target: string): Promise<any> {
    try {
      const hostname = await this.resolveHostname(target);
      return {
        hostname,
        ipAddress: target,
        isUp: true,
        latency: await this.measureLatency(target)
      };
    } catch (error) {
      return {
        ipAddress: target,
        isUp: false
      };
    }
  }

  private async resolveHostname(target: string): Promise<string | undefined> {
    return new Promise((resolve) => {
      dns.reverse(target, (err, hostnames) => {
        if (err || !hostnames.length) {
          resolve(undefined);
        } else {
          resolve(hostnames[0]);
        }
      });
    });
  }

  private async measureLatency(target: string): Promise<number> {
    return new Promise((resolve) => {
      const start = Date.now();
      const socket = new net.Socket();
      
      socket.setTimeout(5000);
      socket.connect(80, target, () => {
        const latency = Date.now() - start;
        socket.destroy();
        resolve(latency);
      });

      socket.on('error', () => {
        resolve(-1);
      });

      socket.on('timeout', () => {
        socket.destroy();
        resolve(-1);
      });
    });
  }

  private async scanPorts(target: string, portRange: string): Promise<any[]> {
    const [startPort, endPort] = portRange.split('-').map(Number);
    const openPorts: any[] = [];
    const commonPorts = [21, 22, 23, 25, 53, 80, 110, 135, 139, 143, 443, 993, 995, 1433, 3306, 3389, 5432, 5900, 8080, 8443];
    
    // Scan common ports first for faster results
    const portsToScan = commonPorts.filter(port => port >= startPort && port <= endPort);
    
    for (const port of portsToScan) {
      const isOpen = await this.checkPort(target, port);
      if (isOpen) {
        openPorts.push({
          port,
          protocol: 'tcp' as const,
          state: 'open',
          service: this.getServiceName(port)
        });
      }
    }

    return openPorts;
  }

  private async checkPort(host: string, port: number): Promise<boolean> {
    return new Promise((resolve) => {
      const socket = new net.Socket();
      const timeout = 3000;

      socket.setTimeout(timeout);
      socket.connect(port, host, () => {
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
    });
  }

  private getServiceName(port: number): string {
    const serviceMap: { [key: number]: string } = {
      21: 'ftp',
      22: 'ssh',
      23: 'telnet',
      25: 'smtp',
      53: 'dns',
      80: 'http',
      110: 'pop3',
      135: 'msrpc',
      139: 'netbios-ssn',
      143: 'imap',
      443: 'https',
      993: 'imaps',
      995: 'pop3s',
      1433: 'mssql',
      3306: 'mysql',
      3389: 'rdp',
      5432: 'postgresql',
      5900: 'vnc',
      8080: 'http-proxy',
      8443: 'https-alt'
    };
    return serviceMap[port] || 'unknown';
  }

  private async detectServices(openPorts: any[], target: string): Promise<any[]> {
    const services: any[] = [];

    for (const portInfo of openPorts) {
      try {
        const serviceInfo = await this.bannerGrab(target, portInfo.port);
        services.push({
          port: portInfo.port,
          service: portInfo.service,
          version: serviceInfo.version || 'Unknown',
          product: serviceInfo.product || 'Unknown',
          extraInfo: serviceInfo.extraInfo
        });
      } catch (error) {
        services.push({
          port: portInfo.port,
          service: portInfo.service,
          version: 'Unknown',
          product: 'Unknown'
        });
      }
    }

    return services;
  }

  private async bannerGrab(host: string, port: number): Promise<any> {
    return new Promise((resolve) => {
      const socket = new net.Socket();
      let banner = '';

      socket.setTimeout(5000);
      socket.connect(port, host, () => {
        // Send HTTP request for web services
        if (port === 80 || port === 8080) {
          socket.write('GET / HTTP/1.1\r\nHost: ' + host + '\r\n\r\n');
        } else if (port === 443 || port === 8443) {
          socket.write('GET / HTTP/1.1\r\nHost: ' + host + '\r\n\r\n');
        }
      });

      socket.on('data', (data) => {
        banner += data.toString();
        socket.destroy();
        resolve(this.parseBanner(banner));
      });

      socket.on('error', () => {
        resolve({ version: 'Unknown', product: 'Unknown' });
      });

      socket.on('timeout', () => {
        socket.destroy();
        resolve({ version: 'Unknown', product: 'Unknown' });
      });
    });
  }

  private parseBanner(banner: string): any {
    // Simple banner parsing - in production, you'd want more sophisticated parsing
    if (banner.includes('Server:')) {
      const serverMatch = banner.match(/Server:\s*([^\r\n]+)/i);
      if (serverMatch) {
        return {
          product: serverMatch[1].split('/')[0],
          version: serverMatch[1].split('/')[1] || 'Unknown'
        };
      }
    }

    if (banner.includes('SSH-')) {
      const sshMatch = banner.match(/SSH-([^\r\n]+)/);
      if (sshMatch) {
        return {
          product: 'SSH',
          version: sshMatch[1]
        };
      }
    }

    return { version: 'Unknown', product: 'Unknown' };
  }

  private analyzeVulnerabilities(openPorts: any[], services: any[]): any[] {
    const vulnerabilities: any[] = [];

    // Check for common vulnerabilities based on open ports and services
    for (const port of openPorts) {
      switch (port.port) {
        case 21:
          vulnerabilities.push({
            id: `vuln-ftp-${Date.now()}`,
            title: 'FTP Service Detected',
            severity: 'medium' as const,
            description: 'FTP service is running. Consider using SFTP instead for secure file transfer.',
            port: port.port,
            service: 'ftp'
          });
          break;
        case 23:
          vulnerabilities.push({
            id: `vuln-telnet-${Date.now()}`,
            title: 'Telnet Service Detected',
            severity: 'high' as const,
            description: 'Telnet transmits data in plaintext. Use SSH instead.',
            port: port.port,
            service: 'telnet'
          });
          break;
        case 80:
          vulnerabilities.push({
            id: `vuln-http-${Date.now()}`,
            title: 'HTTP Service Detected',
            severity: 'low' as const,
            description: 'HTTP service detected. Consider implementing HTTPS for secure communication.',
            port: port.port,
            service: 'http'
          });
          break;
        case 3389:
          vulnerabilities.push({
            id: `vuln-rdp-${Date.now()}`,
            title: 'RDP Service Exposed',
            severity: 'high' as const,
            description: 'Remote Desktop Protocol is exposed to the network. Ensure strong authentication and consider VPN access.',
            port: port.port,
            service: 'rdp'
          });
          break;
      }
    }

    return vulnerabilities;
  }
}
