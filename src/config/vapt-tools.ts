import { VAPTToolConfig, VAPTTool, UserTier, UserRole } from '@/types/vapt';

export const VAPT_TOOLS_CONFIG: Record<VAPTTool, VAPTToolConfig> = {
  'web-vulnerability-scanner': {
    id: 'web-vulnerability-scanner',
    name: 'Web Vulnerability Scanner',
    description: 'Comprehensive web application security scanner with OWASP Top 10 coverage',
    category: 'vulnerability-assessment',
    isPremium: false,
    requiredTier: ['free', 'basic', 'premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🔍',
    order: 1
  },
  'network-scanner': {
    id: 'network-scanner',
    name: 'Network Scanner',
    description: 'Port scanning, service detection, and OS fingerprinting',
    category: 'network-security',
    isPremium: false,
    requiredTier: ['free', 'basic', 'premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🌐',
    order: 2
  },
  'api-security-tester': {
    id: 'api-security-tester',
    name: 'API Security Tester',
    description: 'REST/GraphQL API security testing with authentication bypass detection',
    category: 'api-security',
    isPremium: false,
    requiredTier: ['free', 'basic', 'premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🔌',
    order: 3
  },
  'ssl-tls-analyzer': {
    id: 'ssl-tls-analyzer',
    name: 'SSL/TLS Analyzer',
    description: 'Certificate validation, protocol analysis, and cipher suite testing',
    category: 'network-security',
    isPremium: false,
    requiredTier: ['free', 'basic', 'premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🔒',
    order: 4
  },
  'dns-enumeration': {
    id: 'dns-enumeration',
    name: 'DNS Enumeration',
    description: 'Subdomain discovery, zone transfer testing, and DNS brute forcing',
    category: 'osint',
    isPremium: false,
    requiredTier: ['free', 'basic', 'premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🌍',
    order: 5
  },
  'whois-lookup': {
    id: 'whois-lookup',
    name: 'WHOIS Lookup',
    description: 'Domain intelligence and registration information gathering',
    category: 'osint',
    isPremium: false,
    requiredTier: ['free', 'basic', 'premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '📋',
    order: 6
  },
  'cloud-security-scanner': {
    id: 'cloud-security-scanner',
    name: 'Cloud Security Scanner',
    description: 'AWS/Azure/GCP misconfiguration detection and public bucket scanning',
    category: 'cloud-security',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '☁️',
    order: 7
  },
  'container-kubernetes-security': {
    id: 'container-kubernetes-security',
    name: 'Container/Kubernetes Security',
    description: 'Docker image scanning and Kubernetes RBAC analysis',
    category: 'cloud-security',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🐳',
    order: 8
  },
  'osint-toolkit': {
    id: 'osint-toolkit',
    name: 'OSINT Toolkit',
    description: 'Data leak detection and dark web monitoring',
    category: 'osint',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🕵️',
    order: 9
  },
  'mobile-app-security-analyzer': {
    id: 'mobile-app-security-analyzer',
    name: 'Mobile App Security Analyzer',
    description: 'APK/IPA static and dynamic analysis',
    category: 'mobile-security',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '📱',
    order: 10
  },
  'business-logic-tester': {
    id: 'business-logic-tester',
    name: 'Business Logic Tester',
    description: 'IDOR detection and privilege escalation testing',
    category: 'vulnerability-assessment',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🧠',
    order: 11
  },
  'exploit-framework-integration': {
    id: 'exploit-framework-integration',
    name: 'Exploit Framework Integration',
    description: 'Metasploit integration and PoC auto-exploitation',
    category: 'vulnerability-assessment',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '💥',
    order: 12
  },
  'advanced-reporting': {
    id: 'advanced-reporting',
    name: 'Advanced Reporting',
    description: 'PDF/CSV reports with compliance mapping',
    category: 'reporting',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '📊',
    order: 13
  },
  'security-controls': {
    id: 'security-controls',
    name: 'Security Controls',
    description: 'WAF, firewall, and endpoint configuration checker',
    category: 'management',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🛡️',
    order: 14
  },
  'real-time-monitoring': {
    id: 'real-time-monitoring',
    name: 'Real Time Monitoring',
    description: 'Live scan status, alerts, and notifications',
    category: 'management',
    isPremium: false,
    requiredTier: ['basic', 'premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '📡',
    order: 15
  },
  'scan-scheduler': {
    id: 'scan-scheduler',
    name: 'Scan Scheduler',
    description: 'Automated periodic scanning and scheduling',
    category: 'automation',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '⏰',
    order: 16
  },
  'asset-management': {
    id: 'asset-management',
    name: 'Asset Management',
    description: 'Target inventory, tagging, and status tracking',
    category: 'management',
    isPremium: false,
    requiredTier: ['basic', 'premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '📦',
    order: 17
  },
  'scan-history-compare': {
    id: 'scan-history-compare',
    name: 'Scan History & Compare',
    description: 'Historical scan data and result comparison',
    category: 'reporting',
    isPremium: false,
    requiredTier: ['basic', 'premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '📈',
    order: 18
  },
  'false-positive-management': {
    id: 'false-positive-management',
    name: 'False Positive Management',
    description: 'Mark, exclude, and comment on false positives',
    category: 'management',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '✅',
    order: 19
  },
  'api-integration': {
    id: 'api-integration',
    name: 'API Integration',
    description: 'Webhook, SIEM, Slack, and email alert integration',
    category: 'automation',
    isPremium: true,
    requiredTier: ['premium', 'enterprise'],
    requiredRole: ['super_admin', 'admin', 'expert', 'auditor', 'user'],
    isActive: true,
    icon: '🔗',
    order: 20
  }
};

// Tool categories for organization
export const TOOL_CATEGORIES = {
  'vulnerability-assessment': {
    name: 'Vulnerability Assessment',
    description: 'Tools for identifying security vulnerabilities',
    icon: '🔍',
    color: '#ef4444'
  },
  'network-security': {
    name: 'Network Security',
    description: 'Network scanning and analysis tools',
    icon: '🌐',
    color: '#3b82f6'
  },
  'api-security': {
    name: 'API Security',
    description: 'API testing and security validation',
    icon: '🔌',
    color: '#10b981'
  },
  'cloud-security': {
    name: 'Cloud Security',
    description: 'Cloud infrastructure security tools',
    icon: '☁️',
    color: '#8b5cf6'
  },
  'mobile-security': {
    name: 'Mobile Security',
    description: 'Mobile application security testing',
    icon: '📱',
    color: '#f59e0b'
  },
  'osint': {
    name: 'OSINT',
    description: 'Open Source Intelligence gathering',
    icon: '🕵️',
    color: '#6b7280'
  },
  'reporting': {
    name: 'Reporting',
    description: 'Report generation and analysis',
    icon: '📊',
    color: '#ec4899'
  },
  'management': {
    name: 'Management',
    description: 'Asset and scan management tools',
    icon: '⚙️',
    color: '#14b8a6'
  },
  'automation': {
    name: 'Automation',
    description: 'Automated scanning and integration',
    icon: '🤖',
    color: '#f97316'
  }
};

// User tier configurations
export const USER_TIER_CONFIG = {
  free: {
    name: 'Free',
    description: 'Basic tools for getting started',
    maxScansPerDay: 5,
    maxAssets: 3,
    canSaveResults: false,
    canScheduleScans: false,
    canExportReports: false,
    features: ['Basic scanning', 'Limited results']
  },
  basic: {
    name: 'Basic',
    description: 'Essential tools for individual users',
    maxScansPerDay: 20,
    maxAssets: 10,
    canSaveResults: true,
    canScheduleScans: false,
    canExportReports: false,
    features: ['Save results', 'Scan history', 'Basic dashboard']
  },
  premium: {
    name: 'Premium',
    description: 'Advanced tools for professionals',
    maxScansPerDay: 100,
    maxAssets: 50,
    canSaveResults: true,
    canScheduleScans: true,
    canExportReports: true,
    features: ['All tools', 'Advanced reporting', 'Scheduled scans', 'API access']
  },
  enterprise: {
    name: 'Enterprise',
    description: 'Full platform for organizations',
    maxScansPerDay: -1, // unlimited
    maxAssets: -1, // unlimited
    canSaveResults: true,
    canScheduleScans: true,
    canExportReports: true,
    features: ['Unlimited usage', 'Multi-user management', 'Custom integrations', 'Priority support']
  }
};

// Role permissions
export const ROLE_PERMISSIONS = {
  super_admin: {
    canManageUsers: true,
    canManageSystem: true,
    canViewAuditLogs: true,
    canManageRoles: true,
    canAccessAllData: true,
    canManageIntegrations: true
  },
  admin: {
    canManageUsers: true,
    canManageSystem: false,
    canViewAuditLogs: true,
    canManageRoles: false,
    canAccessAllData: true,
    canManageIntegrations: true
  },
  expert: {
    canManageUsers: false,
    canManageSystem: false,
    canViewAuditLogs: false,
    canManageRoles: false,
    canAccessAllData: false,
    canManageIntegrations: false
  },
  auditor: {
    canManageUsers: false,
    canManageSystem: false,
    canViewAuditLogs: true,
    canManageRoles: false,
    canAccessAllData: true,
    canManageIntegrations: false
  },
  user: {
    canManageUsers: false,
    canManageSystem: false,
    canViewAuditLogs: false,
    canManageRoles: false,
    canAccessAllData: false,
    canManageIntegrations: false
  }
};
