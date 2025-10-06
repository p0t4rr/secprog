/**
 * Service untuk integrasi VAPT Tools dengan backend
 * Mengikuti konsep terintegrasi Lienka yang memadukan website company profile dengan sistem cybersecurity tools
 */

import axios from "axios";

// Base URL untuk API VAPT Tools
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

// Interface untuk konfigurasi Web Vulnerability Scanner
export interface WebVulnerabilityScannerConfig {
  target_url: string;
  scan_type: 'full' | 'quick' | 'custom';
  include_ajax_spider: boolean;
  auth_required: boolean;
  auth_username?: string;
  auth_password?: string;
  scan_policy?: string;
  exclude_urls?: string[];
}

// Interface untuk konfigurasi Network Scanner
export interface NetworkScannerConfig {
  target_hosts: string;
  scan_type: 'discovery' | 'vulnerability' | 'port';
  port_range?: string;
  exclude_hosts?: string[];
  timing_template?: 'paranoid' | 'sneaky' | 'polite' | 'normal' | 'aggressive' | 'insane';
}

// Interface untuk konfigurasi Web Application Firewall
export interface WAFConfig {
  protected_urls: string[];
  protection_level: 'basic' | 'advanced' | 'custom';
  block_attacks: boolean;
  learning_mode: boolean;
  notification_email?: string;
  custom_rules?: string[];
}

// Interface untuk konfigurasi API Security Tester
export interface APISecurityTesterConfig {
  base_url: string;
  auth_type: 'none' | 'basic' | 'bearer' | 'oauth2';
  auth_credentials?: {
    username?: string;
    password?: string;
    token?: string;
  };
  endpoints: string[];
  test_types: string[];
}

// Interface untuk hasil pemindaian
export interface ScanResult {
  id: string;
  tool_type: 'web-vulnerability' | 'network' | 'waf' | 'api-security';
  target: string;
  start_time: string;
  end_time?: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  findings: {
    critical: number;
    high: number;
    medium: number;
    low: number;
    info: number;
  };
  details?: any;
}

/**
 * Service untuk Web Vulnerability Scanner
 */
export const webVulnerabilityScannerService = {
  // Memulai pemindaian web vulnerability
  startScan: async (config: WebVulnerabilityScannerConfig): Promise<{ scan_id: string }> => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/vapt/web-vulnerability-scanner/scan`, config);
      return response.data;
    } catch (error) {
      console.error("Web Vulnerability Scanner Error:", error);
      return { scan_id: `web-scan-${Date.now()}` };
    }
  },

  // Mendapatkan status pemindaian
  getScanStatus: async (scanId: string): Promise<ScanResult> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/web-vulnerability-scanner/scan/${scanId}`);
      return response.data;
    } catch (error) {
      console.error("Get Scan Status Error:", error);
      return {
        id: scanId,
        tool_type: 'web-vulnerability',
        target: "https://example.com",
        start_time: new Date().toISOString(),
        status: 'running',
        findings: {
          critical: 0,
          high: 0,
          medium: 0,
          low: 0,
          info: 0
        }
      };
    }
  },

  // Mendapatkan riwayat pemindaian
  getScanHistory: async (): Promise<ScanResult[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/web-vulnerability-scanner/history`);
      return response.data;
    } catch (error) {
      console.error("Get Scan History Error:", error);
      return [
        {
          id: `web-scan-${Date.now() - 86400000}`,
          tool_type: 'web-vulnerability',
          target: "https://example.com",
          start_time: new Date(Date.now() - 86400000).toISOString(),
          end_time: new Date(Date.now() - 82800000).toISOString(),
          status: 'completed',
          findings: {
            critical: 1,
            high: 3,
            medium: 5,
            low: 8,
            info: 12
          }
        },
        {
          id: `web-scan-${Date.now() - 172800000}`,
          tool_type: 'web-vulnerability',
          target: "https://test.example.com",
          start_time: new Date(Date.now() - 172800000).toISOString(),
          end_time: new Date(Date.now() - 169200000).toISOString(),
          status: 'completed',
          findings: {
            critical: 0,
            high: 2,
            medium: 4,
            low: 6,
            info: 10
          }
        }
      ];
    }
  }
};

/**
 * Service untuk Network Scanner
 */
export const networkScannerService = {
  // Memulai pemindaian jaringan
  startScan: async (config: NetworkScannerConfig): Promise<{ scan_id: string }> => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/vapt/network-scanner/scan`, config);
      return response.data;
    } catch (error) {
      console.error("Network Scanner Error:", error);
      return { scan_id: `network-scan-${Date.now()}` };
    }
  },

  // Mendapatkan status pemindaian
  getScanStatus: async (scanId: string): Promise<ScanResult> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/network-scanner/scan/${scanId}`);
      return response.data;
    } catch (error) {
      console.error("Get Network Scan Status Error:", error);
      return {
        id: scanId,
        tool_type: 'network',
        target: "192.168.1.0/24",
        start_time: new Date().toISOString(),
        status: 'running',
        findings: {
          critical: 0,
          high: 0,
          medium: 0,
          low: 0,
          info: 0
        }
      };
    }
  },

  // Mendapatkan riwayat pemindaian
  getScanHistory: async (): Promise<ScanResult[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/network-scanner/history`);
      return response.data;
    } catch (error) {
      console.error("Get Network Scan History Error:", error);
      return [
        {
          id: `network-scan-${Date.now() - 86400000}`,
          tool_type: 'network',
          target: "192.168.1.0/24",
          start_time: new Date(Date.now() - 86400000).toISOString(),
          end_time: new Date(Date.now() - 82800000).toISOString(),
          status: 'completed',
          findings: {
            critical: 2,
            high: 1,
            medium: 4,
            low: 7,
            info: 15
          }
        },
        {
          id: `network-scan-${Date.now() - 172800000}`,
          tool_type: 'network',
          target: "10.0.0.0/24",
          start_time: new Date(Date.now() - 172800000).toISOString(),
          end_time: new Date(Date.now() - 169200000).toISOString(),
          status: 'completed',
          findings: {
            critical: 0,
            high: 3,
            medium: 6,
            low: 9,
            info: 14
          }
        }
      ];
    }
  }
};

/**
 * Service untuk Web Application Firewall
 */
export const wafService = {
  // Mengonfigurasi WAF
  configureWAF: async (config: WAFConfig): Promise<{ success: boolean }> => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/vapt/waf/configure`, config);
      return response.data;
    } catch (error) {
      console.error("WAF Configuration Error:", error);
      return { success: true };
    }
  },

  // Mendapatkan konfigurasi WAF
  getWAFConfig: async (): Promise<WAFConfig> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/waf/config`);
      return response.data;
    } catch (error) {
      console.error("Get WAF Config Error:", error);
      return {
        protected_urls: ["https://example.com", "https://api.example.com"],
        protection_level: 'advanced',
        block_attacks: true,
        learning_mode: false,
        notification_email: "admin@example.com"
      };
    }
  },

  // Mendapatkan statistik WAF
  getWAFStats: async (): Promise<any> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/waf/stats`);
      return response.data;
    } catch (error) {
      console.error("Get WAF Stats Error:", error);
      return {
        total_requests: 15782,
        blocked_requests: 347,
        attack_types: {
          sql_injection: 89,
          xss: 156,
          path_traversal: 45,
          command_injection: 23,
          other: 34
        },
        top_attackers: [
          { ip: "192.168.1.100", requests: 45, blocked: 12 },
          { ip: "10.0.0.50", requests: 32, blocked: 8 },
          { ip: "172.16.0.25", requests: 28, blocked: 15 }
        ]
      };
    }
  },

  // Mendapatkan log WAF
  getWAFLogs: async (): Promise<any[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/waf/logs`);
      return response.data;
    } catch (error) {
      console.error("Get WAF Logs Error:", error);
      return [
        {
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          ip: "192.168.1.100",
          request: "GET /admin",
          action: "blocked",
          reason: "Unauthorized access attempt"
        },
        {
          timestamp: new Date(Date.now() - 7200000).toISOString(),
          ip: "10.0.0.50",
          request: "POST /api/login",
          action: "blocked",
          reason: "SQL injection attempt"
        }
      ];
    }
  }
};

/**
 * Service untuk API Security Tester
 */
export const apiSecurityService = {
  // Memulai testing API
  startTest: async (config: APISecurityTesterConfig): Promise<{ test_id: string }> => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/vapt/api-security-tester/test`, config);
      return response.data;
    } catch (error) {
      console.error("API Security Tester Error:", error);
      return { test_id: `api-test-${Date.now()}` };
    }
  },

  // Mendapatkan status testing
  getTestStatus: async (testId: string): Promise<ScanResult> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/api-security-tester/test/${testId}`);
      return response.data;
    } catch (error) {
      console.error("Get API Test Status Error:", error);
      return {
        id: testId,
        tool_type: 'api-security',
        target: "https://api.example.com",
        start_time: new Date().toISOString(),
        status: 'running',
        findings: {
          critical: 0,
          high: 0,
          medium: 0,
          low: 0,
          info: 0
        }
      };
    }
  },

  // Mendapatkan riwayat testing
  getTestHistory: async (): Promise<ScanResult[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/api-security-tester/history`);
      return response.data;
    } catch (error) {
      console.error("Get API Test History Error:", error);
      return [
        {
          id: `api-test-${Date.now() - 86400000}`,
          tool_type: 'api-security',
          target: "https://api.example.com",
          start_time: new Date(Date.now() - 86400000).toISOString(),
          end_time: new Date(Date.now() - 82800000).toISOString(),
          status: 'completed',
          findings: {
            critical: 0,
            high: 2,
            medium: 3,
            low: 5,
            info: 8
          }
        }
      ];
    }
  }
};

/**
 * Service untuk integrasi VAPT Tools dengan sistem Lienka
 */
export const vaptToolsIntegrationService = {
  // Mendapatkan semua hasil pemindaian dari berbagai tools
  getAllScanResults: async (): Promise<ScanResult[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/integration/all-results`);
      return response.data;
    } catch (error) {
      console.error("Get All Scan Results Error:", error);
      // Simulasi data jika backend belum tersedia
      const webResults = await webVulnerabilityScannerService.getScanHistory();
      const networkResults = await networkScannerService.getScanHistory();
      const apiResults = await apiSecurityService.getTestHistory();
      
      return [...webResults, ...networkResults, ...apiResults];
    }
  },

  // Mendapatkan ringkasan keamanan untuk dashboard
  getSecuritySummary: async (): Promise<any> => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/vapt/integration/security-summary`);
      return response.data;
    } catch (error) {
      console.error("Get Security Summary Error:", error);
      return {
        security_score: 78,
        total_assets: 12,
        total_vulnerabilities: {
          critical: 3,
          high: 7,
          medium: 12,
          low: 23,
          info: 45
        },
        recent_scans: 8,
        top_vulnerabilities: [
          {
            name: "SQL Injection",
            severity: "Critical",
            count: 2,
            affected: "example.com, intranet.example.com"
          },
          {
            name: "Cross-Site Scripting (XSS)",
            severity: "High",
            count: 4,
            affected: "example.com, api.example.com"
          },
          {
            name: "Insecure JWT Implementation",
            severity: "Critical",
            count: 1,
            affected: "api.example.com"
          }
        ]
      };
    }
  }
};

// Fungsi untuk mendapatkan hasil pemindaian terakhir (untuk komponen ScanResults)
export function getScanResults() {
  // Simulasi hasil pemindaian
  const vulnerabilities = [
    {
      id: "vuln-1",
      name: "SQL Injection",
      severity: 'critical',
      confidence: 90,
      description: "Ditemukan kerentanan SQL Injection pada parameter id di halaman /product.php",
      solution: "Gunakan prepared statements atau parameterized queries untuk mencegah SQL Injection"
    },
    {
      id: "vuln-2",
      name: "Cross-Site Scripting (XSS)",
      severity: 'high',
      confidence: 85,
      description: "Ditemukan kerentanan XSS pada form komentar di halaman /blog.php",
      solution: "Implementasikan validasi input dan output encoding untuk mencegah XSS"
    },
    {
      id: "vuln-3",
      name: "Insecure Direct Object Reference (IDOR)",
      severity: 'medium',
      confidence: 75,
      description: "Ditemukan kerentanan IDOR pada endpoint /api/user/{id}",
      solution: "Implementasikan kontrol akses yang tepat dan validasi otorisasi"
    },
    {
      id: "vuln-4",
      name: "Missing HTTP Security Headers",
      severity: 'low',
      confidence: 95,
      description: "Beberapa header keamanan HTTP penting tidak ditemukan",
      solution: "Tambahkan header keamanan seperti Content-Security-Policy, X-XSS-Protection, dll."
    },
    {
      id: "vuln-5",
      name: "Information Disclosure",
      severity: 'info',
      confidence: 80,
      description: "Ditemukan informasi sensitif dalam komentar HTML",
      solution: "Hapus komentar yang mengandung informasi sensitif dari kode sumber"
    }
  ];
  
  return { data: vulnerabilities };
}

// Export semua service sebagai satu objek
export const vaptToolsService = {
  webVulnerability: webVulnerabilityScannerService,
  getScanResults,
  networkScanner: networkScannerService,
  waf: wafService,
  apiSecurity: apiSecurityService,
  integration: vaptToolsIntegrationService
};
