// Types untuk sistem role-based access control VAPT Tools
export interface VAPTRole {
  id: string;
  name: string;
  displayName: string;
  description: string;
  priority: number;
  permissions: VAPTPermission[];
  inheritsFrom?: string[]; // Role yang diwarisi
}

export interface VAPTPermission {
  id: string;
  name: string;
  description: string;
  category: 'tools' | 'admin' | 'reports' | 'users' | 'system';
  resource: string;
  action: 'create' | 'read' | 'update' | 'delete' | 'execute' | 'manage';
}

export interface VAPTUser {
  id: string;
  email: string;
  name: string;
  role: string;
  tier: string;
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  createdAt: Date;
  lastLogin?: Date;
  permissions?: string[];
  tenantId?: string;
}

export interface VAPTRoleAssignment {
  userId: string;
  roleId: string;
  assignedBy: string;
  assignedAt: Date;
  expiresAt?: Date;
  tenantId?: string;
}

// Enum untuk role IDs
export enum VAPTRoles {
  SUPER_ADMIN = 'super-admin',
  ADMIN = 'admin',
  PROFESSIONAL = 'professional',
  EXPERT = 'expert',
  AUDITOR = 'auditor',
  USER_ENTERPRISE = 'user-enterprise',
  USER_PREMIUM = 'user-premium',
  USER_BASIC = 'user-basic',
  USER_FREE = 'user-free'
}

// Enum untuk permission IDs
export enum VAPTPermissions {
  // System permissions
  SYSTEM_MANAGE = 'system:manage',
  SYSTEM_CONFIG = 'system:config',
  SYSTEM_AUDIT = 'system:audit',
  
  // User management permissions
  USERS_CREATE = 'users:create',
  USERS_READ = 'users:read',
  USERS_UPDATE = 'users:update',
  USERS_DELETE = 'users:delete',
  USERS_MANAGE_ROLES = 'users:manage-roles',
  
  // Tools permissions
  TOOLS_WEB_SCANNER = 'tools:web-scanner',
  TOOLS_NETWORK_SCANNER = 'tools:network-scanner',
  TOOLS_API_TESTER = 'tools:api-tester',
  TOOLS_SSL_ANALYZER = 'tools:ssl-analyzer',
  TOOLS_DNS_ENUMERATION = 'tools:dns-enumeration',
  TOOLS_WHOIS_LOOKUP = 'tools:whois-lookup',
  TOOLS_CLOUD_SCANNER = 'tools:cloud-scanner',
  TOOLS_CONTAINER_SCANNER = 'tools:container-scanner',
  TOOLS_OSINT_TOOLKIT = 'tools:osint-toolkit',
  TOOLS_MOBILE_ANALYZER = 'tools:mobile-analyzer',
  TOOLS_BUSINESS_LOGIC = 'tools:business-logic',
  TOOLS_EXPLOIT_FRAMEWORK = 'tools:exploit-framework',
  TOOLS_CUSTOM_PAYLOADS = 'tools:custom-payloads',
  
  // Scanning permissions
  SCAN_EXECUTE = 'scan:execute',
  SCAN_SCHEDULE = 'scan:schedule',
  SCAN_MANAGE = 'scan:manage',
  SCAN_HISTORY = 'scan:history',
  
  // Reporting permissions
  REPORTS_GENERATE = 'reports:generate',
  REPORTS_ADVANCED = 'reports:advanced',
  REPORTS_EXPORT = 'reports:export',
  REPORTS_COMPLIANCE = 'reports:compliance',
  
  // Asset management permissions
  ASSETS_CREATE = 'assets:create',
  ASSETS_READ = 'assets:read',
  ASSETS_UPDATE = 'assets:update',
  ASSETS_DELETE = 'assets:delete',
  
  // API permissions
  API_ACCESS = 'api:access',
  API_INTEGRATION = 'api:integration',
  API_WEBHOOK = 'api:webhook',
  
  // Monitoring permissions
  MONITORING_VIEW = 'monitoring:view',
  MONITORING_REALTIME = 'monitoring:realtime',
  MONITORING_ALERTS = 'monitoring:alerts'
}

// Interface untuk access control result
export interface AccessControlResult {
  allowed: boolean;
  reason?: string;
  redirectTo?: string;
  requiredRole?: string;
  requiredPermission?: string;
  userRole?: string;
  userPermissions?: string[];
}

// Interface untuk feature access matrix
export interface FeatureAccessMatrix {
  [featureId: string]: {
    requiredRole?: string[];
    requiredPermission?: string[];
    requiredTier?: string[];
    accessLevel?: 'basic' | 'standard' | 'advanced' | 'full';
  };
}
