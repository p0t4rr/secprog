// Types untuk sistem tier-based VAPT Tools
export interface VAPTTier {
  id: string;
  name: string;
  displayName: string;
  price: number;
  currency: string;
  billingPeriod: 'monthly' | 'yearly';
  description: string;
  features: VAPTFeature[];
  limitations: VAPTLimitation[];
  toolsAccess: VAPTToolAccess[];
  priority: number;
  isPopular?: boolean;
  maxScansPerMonth: number;
  maxTargets: number;
  reportFormats: string[];
  supportLevel: 'basic' | 'standard' | 'premium' | 'enterprise';
}

export interface VAPTFeature {
  id: string;
  name: string;
  description: string;
  included: boolean;
  icon?: string;
}

export interface VAPTLimitation {
  type: 'scan_frequency' | 'target_count' | 'report_retention' | 'api_calls' | 'concurrent_scans';
  value: number;
  unit: string;
  description: string;
}

export interface VAPTToolAccess {
  toolId: string;
  toolName: string;
  accessLevel: 'none' | 'basic' | 'standard' | 'advanced' | 'full';
  features: string[];
  limitations?: string[];
}

export interface UserSubscription {
  userId: string;
  tierId: string;
  status: 'active' | 'inactive' | 'suspended' | 'cancelled';
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  paymentMethod: string;
  usage: SubscriptionUsage;
}

export interface SubscriptionUsage {
  scansThisMonth: number;
  targetsActive: number;
  apiCallsThisMonth: number;
  storageUsed: number; // in MB
  lastScanDate?: Date;
  concurrentScansActive: number;
}

export interface VAPTScanResult {
  id: string;
  userId: string;
  targetUrl: string;
  scanType: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  startTime: Date;
  endTime?: Date;
  vulnerabilities: Vulnerability[];
  riskScore: number;
  reportUrl?: string;
  tier: string;
}

export interface Vulnerability {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  cvssScore?: number;
  category: string;
  location: string;
  recommendation: string;
  references: string[];
  proofOfConcept?: string;
}

// Enum untuk tools yang tersedia
export enum VAPTTools {
  WEB_SCANNER = 'web-scanner',
  NETWORK_SCANNER = 'network-scanner',
  API_TESTER = 'api-tester',
  SSL_ANALYZER = 'ssl-analyzer',
  SUBDOMAIN_FINDER = 'subdomain-finder',
  PORT_SCANNER = 'port-scanner',
  SQL_INJECTION_TESTER = 'sql-injection-tester',
  XSS_SCANNER = 'xss-scanner',
  DIRECTORY_BRUTEFORCER = 'directory-bruteforcer',
  VULNERABILITY_DATABASE = 'vulnerability-database',
  COMPLIANCE_CHECKER = 'compliance-checker',
  THREAT_INTELLIGENCE = 'threat-intelligence',
  ADVANCED_REPORTING = 'advanced-reporting',
  API_INTEGRATION = 'api-integration',
  CUSTOM_PAYLOADS = 'custom-payloads'
}
