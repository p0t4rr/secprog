export interface ModuleConfig {
  id: string;
  name: string;
  description: string;
  version: string;
  lastUpdated: string;
  techStack: string[];
  dependencies: Record<string, string>;
  category: string;
  enabled: boolean;
}

const moduleConfigs: Record<string, ModuleConfig> = {
  'web-vulnerability-scanner': {
    id: 'web-vulnerability-scanner',
    name: 'Web Vulnerability Scanner',
    description: 'Comprehensive web application security scanner',
    version: '2.1.0',
    lastUpdated: '2024-01-15',
    techStack: ['React', 'TypeScript', 'Node.js', 'Prisma'],
    dependencies: {
      'react': '^18.0.0',
      'typescript': '^5.0.0',
      'prisma': '^5.0.0',
      'axios': '^1.6.0'
    },
    category: 'security',
    enabled: true
  },
  'network-scanner': {
    id: 'network-scanner',
    name: 'Network Scanner',
    description: 'Network infrastructure security scanner',
    version: '1.8.2',
    lastUpdated: '2024-01-10',
    techStack: ['React', 'TypeScript', 'Socket.io'],
    dependencies: {
      'react': '^18.0.0',
      'typescript': '^5.0.0',
      'socket.io-client': '^4.7.0'
    },
    category: 'security',
    enabled: true
  },
  'api-security-tester': {
    id: 'api-security-tester',
    name: 'API Security Tester',
    description: 'REST API security testing tool',
    version: '1.5.1',
    lastUpdated: '2024-01-08',
    techStack: ['React', 'TypeScript', 'OpenAPI'],
    dependencies: {
      'react': '^18.0.0',
      'typescript': '^5.0.0',
      'swagger-ui-react': '^5.0.0'
    },
    category: 'security',
    enabled: true
  },
  'web-application-firewall': {
    id: 'web-application-firewall',
    name: 'Web Application Firewall',
    description: 'Real Time web application protection',
    version: '2.0.3',
    lastUpdated: '2024-01-12',
    techStack: ['React', 'TypeScript', 'WebAssembly'],
    dependencies: {
      'react': '^18.0.0',
      'typescript': '^5.0.0',
      'wasm-pack': '^0.12.0'
    },
    category: 'security',
    enabled: true
  }
};

export function getModuleConfig(moduleId: string): ModuleConfig | null {
  return moduleConfigs[moduleId] || null;
}

export function getAllModuleConfigs(): ModuleConfig[] {
  return Object.values(moduleConfigs);
}

export function getModulesByCategory(category: string): ModuleConfig[] {
  return Object.values(moduleConfigs).filter(module => module.category === category);
}

export function updateModuleConfig(moduleId: string, updates: Partial<ModuleConfig>): boolean {
  if (moduleConfigs[moduleId]) {
    moduleConfigs[moduleId] = { ...moduleConfigs[moduleId], ...updates };
    return true;
  }
  return false;
} 