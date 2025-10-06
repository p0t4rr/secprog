// VAPT Tools Types and Interfaces

export interface VAPTUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tier: UserTier;
  allowedTools: VAPTTool[];
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
  isActive: boolean;
  tenantId?: string;
}

export type UserRole = 
  | 'super_admin'
  | 'admin'
  | 'expert'
  | 'auditor'
  | 'user';

export type UserTier = 
  | 'free'
  | 'basic'
  | 'premium'
  | 'enterprise';

export type VAPTTool = 
  | 'web-vulnerability-scanner'
  | 'network-scanner'
  | 'api-security-tester'
  | 'ssl-tls-analyzer'
  | 'dns-enumeration'
  | 'whois-lookup'
  | 'cloud-security-scanner'
  | 'container-kubernetes-security'
  | 'osint-toolkit'
  | 'mobile-app-security-analyzer'
  | 'business-logic-tester'
  | 'exploit-framework-integration'
  | 'advanced-reporting'
  | 'security-controls'
  | 'real-time-monitoring'
  | 'scan-scheduler'
  | 'asset-management'
  | 'scan-history-compare'
  | 'false-positive-management'
  | 'api-integration';

export interface VAPTToolConfig {
  id: VAPTTool;
  name: string;
  description: string;
  category: ToolCategory;
  isPremium: boolean;
  requiredTier: UserTier[];
  requiredRole: UserRole[];
  isActive: boolean;
  icon: string;
  order: number;
}

export type ToolCategory = 
  | 'vulnerability-assessment'
  | 'network-security'
  | 'api-security'
  | 'cloud-security'
  | 'mobile-security'
  | 'osint'
  | 'reporting'
  | 'management'
  | 'automation';

export interface ScanResult {
  id: string;
  userId: string;
  toolId: VAPTTool;
  target: string;
  status: ScanStatus;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  results: any;
  vulnerabilities: Vulnerability[];
  metadata: ScanMetadata;
  reportUrl?: string;
}

export type ScanStatus = 
  | 'pending'
  | 'running'
  | 'completed'
  | 'failed'
  | 'cancelled';

export interface Vulnerability {
  id: string;
  title: string;
  description: string;
  severity: VulnerabilitySeverity;
  cvss: number;
  cve?: string;
  category: string;
  location: string;
  evidence: string;
  recommendation: string;
  isFalsePositive: boolean;
  status: VulnerabilityStatus;
  tags: string[];
}

export type VulnerabilitySeverity = 
  | 'critical'
  | 'high'
  | 'medium'
  | 'low'
  | 'info';

export type VulnerabilityStatus = 
  | 'open'
  | 'confirmed'
  | 'false_positive'
  | 'fixed'
  | 'accepted_risk';

export interface ScanMetadata {
  userAgent?: string;
  scanType: string;
  options: Record<string, any>;
  environment: string;
  version: string;
}

export interface Asset {
  id: string;
  userId: string;
  name: string;
  type: AssetType;
  url: string;
  description?: string;
  tags: string[];
  isActive: boolean;
  lastScanDate?: Date;
  riskScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export type AssetType = 
  | 'web_application'
  | 'api'
  | 'network'
  | 'mobile_app'
  | 'cloud_resource'
  | 'container'
  | 'domain';

export interface ScanSchedule {
  id: string;
  userId: string;
  assetId: string;
  toolId: VAPTTool;
  name: string;
  cronExpression: string;
  isActive: boolean;
  lastRun?: Date;
  nextRun: Date;
  options: Record<string, any>;
  notifications: NotificationConfig[];
}

export interface NotificationConfig {
  type: NotificationType;
  target: string;
  conditions: string[];
}

export type NotificationType = 
  | 'email'
  | 'slack'
  | 'webhook'
  | 'sms';

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId: string;
  details: Record<string, any>;
  ipAddress: string;
  userAgent: string;
  timestamp: Date;
}

export interface VAPTDashboardMetrics {
  totalScans: number;
  activeScans: number;
  totalVulnerabilities: number;
  criticalVulnerabilities: number;
  highVulnerabilities: number;
  mediumVulnerabilities: number;
  lowVulnerabilities: number;
  totalAssets: number;
  riskScore: number;
  trendsData: TrendData[];
}

export interface TrendData {
  date: string;
  scans: number;
  vulnerabilities: number;
  riskScore: number;
}

export interface ComplianceReport {
  id: string;
  framework: ComplianceFramework;
  score: number;
  requirements: ComplianceRequirement[];
  generatedAt: Date;
  validUntil: Date;
}

export type ComplianceFramework = 
  | 'owasp_top_10'
  | 'nist_csf'
  | 'iso_27001'
  | 'pci_dss'
  | 'gdpr'
  | 'hipaa';

export interface ComplianceRequirement {
  id: string;
  title: string;
  description: string;
  status: ComplianceStatus;
  evidence: string[];
  recommendations: string[];
}

export type ComplianceStatus = 
  | 'compliant'
  | 'non_compliant'
  | 'partial'
  | 'not_applicable';

// Permission checking utilities
export interface PermissionCheck {
  hasAccess: boolean;
  reason?: string;
  upgradeRequired?: boolean;
  requiredTier?: UserTier;
}

export interface VAPTPermissions {
  canUseTool(user: VAPTUser, tool: VAPTTool): PermissionCheck;
  canViewReports(user: VAPTUser): PermissionCheck;
  canManageUsers(user: VAPTUser): PermissionCheck;
  canScheduleScans(user: VAPTUser): PermissionCheck;
  canExportData(user: VAPTUser): PermissionCheck;
  canAccessAPI(user: VAPTUser): PermissionCheck;
}
