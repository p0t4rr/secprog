import { VAPTTier, VAPTTools } from '@/types/vapt-tiers';

export const VAPT_TIERS: VAPTTier[] = [
  {
    id: 'free',
    name: 'free',
    displayName: 'Gratis',
    price: 0,
    currency: 'IDR',
    billingPeriod: 'monthly',
    description: 'Cocok untuk pemula yang ingin mencoba tools VAPT dasar',
    maxScansPerMonth: 5,
    maxTargets: 1,
    reportFormats: ['html'],
    supportLevel: 'basic',
    priority: 1,
    features: [
      {
        id: 'basic-web-scan',
        name: 'Pemindaian Web Dasar',
        description: 'Pemindaian kerentanan web sederhana',
        included: true
      },
      {
        id: 'basic-reports',
        name: 'Laporan HTML',
        description: 'Laporan hasil scan dalam format HTML',
        included: true
      },
      {
        id: 'community-support',
        name: 'Dukungan Komunitas',
        description: 'Akses ke forum komunitas dan dokumentasi',
        included: true
      }
    ],
    limitations: [
      {
        type: 'scan_frequency',
        value: 5,
        unit: 'per bulan',
        description: 'Maksimal 5 scan per bulan'
      },
      {
        type: 'target_count',
        value: 1,
        unit: 'target',
        description: 'Hanya 1 target yang dapat dipindai'
      },
      {
        type: 'report_retention',
        value: 7,
        unit: 'hari',
        description: 'Laporan disimpan selama 7 hari'
      }
    ],
    toolsAccess: [
      {
        toolId: VAPTTools.WEB_SCANNER,
        toolName: 'Web Scanner',
        accessLevel: 'basic',
        features: ['Deteksi XSS dasar', 'Deteksi SQL Injection sederhana'],
        limitations: ['Maksimal 10 halaman per scan']
      }
    ]
  },
  {
    id: 'starter',
    name: 'starter',
    displayName: 'Pemula',
    price: 299000,
    currency: 'IDR',
    billingPeriod: 'monthly',
    description: 'Ideal untuk startup dan bisnis kecil yang membutuhkan keamanan dasar',
    maxScansPerMonth: 25,
    maxTargets: 3,
    reportFormats: ['html', 'pdf'],
    supportLevel: 'standard',
    priority: 2,
    features: [
      {
        id: 'web-api-scan',
        name: 'Pemindaian Web & API',
        description: 'Pemindaian komprehensif untuk web dan API',
        included: true
      },
      {
        id: 'ssl-analysis',
        name: 'Analisis SSL/TLS',
        description: 'Pemeriksaan konfigurasi SSL/TLS',
        included: true
      },
      {
        id: 'pdf-reports',
        name: 'Laporan PDF',
        description: 'Laporan profesional dalam format PDF',
        included: true
      },
      {
        id: 'email-support',
        name: 'Dukungan Email',
        description: 'Dukungan teknis melalui email',
        included: true
      }
    ],
    limitations: [
      {
        type: 'scan_frequency',
        value: 25,
        unit: 'per bulan',
        description: 'Maksimal 25 scan per bulan'
      },
      {
        type: 'target_count',
        value: 3,
        unit: 'target',
        description: 'Maksimal 3 target aktif'
      },
      {
        type: 'report_retention',
        value: 30,
        unit: 'hari',
        description: 'Laporan disimpan selama 30 hari'
      },
      {
        type: 'api_calls',
        value: 1000,
        unit: 'per bulan',
        description: 'Maksimal 1000 API calls per bulan'
      }
    ],
    toolsAccess: [
      {
        toolId: VAPTTools.WEB_SCANNER,
        toolName: 'Web Scanner',
        accessLevel: 'standard',
        features: ['Deteksi XSS lengkap', 'Deteksi SQL Injection', 'CSRF detection', 'Directory traversal'],
        limitations: ['Maksimal 50 halaman per scan']
      },
      {
        toolId: VAPTTools.API_TESTER,
        toolName: 'API Security Tester',
        accessLevel: 'basic',
        features: ['Authentication testing', 'Input validation'],
        limitations: ['Maksimal 20 endpoints per scan']
      },
      {
        toolId: VAPTTools.SSL_ANALYZER,
        toolName: 'SSL/TLS Analyzer',
        accessLevel: 'standard',
        features: ['Certificate validation', 'Cipher suite analysis', 'Protocol testing']
      }
    ]
  },
  {
    id: 'professional',
    name: 'professional',
    displayName: 'Profesional',
    price: 799000,
    currency: 'IDR',
    billingPeriod: 'monthly',
    description: 'Untuk perusahaan menengah yang membutuhkan keamanan komprehensif',
    maxScansPerMonth: 100,
    maxTargets: 10,
    reportFormats: ['html', 'pdf', 'json', 'xml'],
    supportLevel: 'premium',
    priority: 3,
    isPopular: true,
    features: [
      {
        id: 'advanced-scanning',
        name: 'Pemindaian Lanjutan',
        description: 'Pemindaian dengan teknologi AI dan machine learning',
        included: true
      },
      {
        id: 'network-scanning',
        name: 'Pemindaian Jaringan',
        description: 'Pemindaian infrastruktur jaringan lengkap',
        included: true
      },
      {
        id: 'compliance-check',
        name: 'Pemeriksaan Compliance',
        description: 'Pemeriksaan kepatuhan terhadap standar keamanan',
        included: true
      },
      {
        id: 'api-integration',
        name: 'Integrasi API',
        description: 'API untuk integrasi dengan sistem existing',
        included: true
      },
      {
        id: 'priority-support',
        name: 'Dukungan Prioritas',
        description: 'Dukungan teknis dengan prioritas tinggi',
        included: true
      }
    ],
    limitations: [
      {
        type: 'scan_frequency',
        value: 100,
        unit: 'per bulan',
        description: 'Maksimal 100 scan per bulan'
      },
      {
        type: 'target_count',
        value: 10,
        unit: 'target',
        description: 'Maksimal 10 target aktif'
      },
      {
        type: 'report_retention',
        value: 90,
        unit: 'hari',
        description: 'Laporan disimpan selama 90 hari'
      },
      {
        type: 'api_calls',
        value: 10000,
        unit: 'per bulan',
        description: 'Maksimal 10,000 API calls per bulan'
      },
      {
        type: 'concurrent_scans',
        value: 3,
        unit: 'scan bersamaan',
        description: 'Maksimal 3 scan bersamaan'
      }
    ],
    toolsAccess: [
      {
        toolId: VAPTTools.WEB_SCANNER,
        toolName: 'Web Scanner',
        accessLevel: 'advanced',
        features: ['Full OWASP Top 10', 'Custom payloads', 'Advanced XSS detection', 'Business logic testing']
      },
      {
        toolId: VAPTTools.NETWORK_SCANNER,
        toolName: 'Network Scanner',
        accessLevel: 'standard',
        features: ['Port scanning', 'Service detection', 'OS fingerprinting', 'Vulnerability mapping']
      },
      {
        toolId: VAPTTools.API_TESTER,
        toolName: 'API Security Tester',
        accessLevel: 'advanced',
        features: ['GraphQL testing', 'REST API testing', 'Authentication bypass', 'Rate limiting detection']
      },
      {
        toolId: VAPTTools.SUBDOMAIN_FINDER,
        toolName: 'Subdomain Finder',
        accessLevel: 'standard',
        features: ['DNS enumeration', 'Certificate transparency logs', 'Brute force discovery']
      },
      {
        toolId: VAPTTools.COMPLIANCE_CHECKER,
        toolName: 'Compliance Checker',
        accessLevel: 'standard',
        features: ['PCI DSS', 'ISO 27001', 'GDPR compliance checks']
      }
    ]
  },
  {
    id: 'enterprise',
    name: 'enterprise',
    displayName: 'Enterprise',
    price: 1999000,
    currency: 'IDR',
    billingPeriod: 'monthly',
    description: 'Solusi lengkap untuk perusahaan besar dengan kebutuhan keamanan tinggi',
    maxScansPerMonth: -1, // Unlimited
    maxTargets: -1, // Unlimited
    reportFormats: ['html', 'pdf', 'json', 'xml', 'csv', 'docx'],
    supportLevel: 'enterprise',
    priority: 4,
    features: [
      {
        id: 'unlimited-scanning',
        name: 'Pemindaian Tanpa Batas',
        description: 'Pemindaian unlimited untuk semua target',
        included: true
      },
      {
        id: 'custom-tools',
        name: 'Tools Kustom',
        description: 'Pengembangan tools sesuai kebutuhan spesifik',
        included: true
      },
      {
        id: 'threat-intelligence',
        name: 'Threat Intelligence',
        description: 'Akses ke database threat intelligence terbaru',
        included: true
      },
      {
        id: 'dedicated-support',
        name: 'Dedicated Support',
        description: 'Tim support khusus dan SLA terjamin',
        included: true
      },
      {
        id: 'on-premise-deployment',
        name: 'On-Premise Deployment',
        description: 'Opsi deployment di infrastruktur sendiri',
        included: true
      },
      {
        id: 'advanced-analytics',
        name: 'Analytics Lanjutan',
        description: 'Dashboard analytics dan reporting lanjutan',
        included: true
      }
    ],
    limitations: [
      {
        type: 'scan_frequency',
        value: -1,
        unit: 'unlimited',
        description: 'Pemindaian tanpa batas'
      },
      {
        type: 'target_count',
        value: -1,
        unit: 'unlimited',
        description: 'Target tanpa batas'
      },
      {
        type: 'report_retention',
        value: 365,
        unit: 'hari',
        description: 'Laporan disimpan selama 1 tahun'
      },
      {
        type: 'api_calls',
        value: -1,
        unit: 'unlimited',
        description: 'API calls tanpa batas'
      },
      {
        type: 'concurrent_scans',
        value: 10,
        unit: 'scan bersamaan',
        description: 'Maksimal 10 scan bersamaan'
      }
    ],
    toolsAccess: [
      {
        toolId: VAPTTools.WEB_SCANNER,
        toolName: 'Web Scanner',
        accessLevel: 'full',
        features: ['Full feature access', 'Custom rules', 'Advanced reporting', 'Integration capabilities']
      },
      {
        toolId: VAPTTools.NETWORK_SCANNER,
        toolName: 'Network Scanner',
        accessLevel: 'full',
        features: ['Advanced network mapping', 'Custom scripts', 'Stealth scanning', 'Large network support']
      },
      {
        toolId: VAPTTools.API_TESTER,
        toolName: 'API Security Tester',
        accessLevel: 'full',
        features: ['All API protocols', 'Custom authentication', 'Advanced fuzzing', 'CI/CD integration']
      },
      {
        toolId: VAPTTools.THREAT_INTELLIGENCE,
        toolName: 'Threat Intelligence',
        accessLevel: 'full',
        features: ['Real Time threat feeds', 'IOC matching', 'Attribution analysis', 'Custom indicators']
      },
      {
        toolId: VAPTTools.CUSTOM_PAYLOADS,
        toolName: 'Custom Payloads',
        accessLevel: 'full',
        features: ['Payload generator', 'Custom exploits', 'Zero-day testing', 'Advanced evasion']
      },
      {
        toolId: VAPTTools.ADVANCED_REPORTING,
        toolName: 'Advanced Reporting',
        accessLevel: 'full',
        features: ['Executive dashboards', 'Trend analysis', 'Custom templates', 'Automated reporting']
      }
    ]
  }
];

// Helper functions untuk tier management
export const getTierById = (tierId: string): VAPTTier | undefined => {
  return VAPT_TIERS.find(tier => tier.id === tierId);
};

export const getTierByName = (tierName: string): VAPTTier | undefined => {
  return VAPT_TIERS.find(tier => tier.name === tierName);
};

export const getAvailableTools = (tierId: string): string[] => {
  const tier = getTierById(tierId);
  return tier ? tier.toolsAccess.map(tool => tool.toolId) : [];
};

export const canAccessTool = (tierId: string, toolId: string): boolean => {
  const tier = getTierById(tierId);
  if (!tier) return false;
  
  return tier.toolsAccess.some(tool => tool.toolId === toolId && tool.accessLevel !== 'none');
};

export const getToolAccessLevel = (tierId: string, toolId: string): string => {
  const tier = getTierById(tierId);
  if (!tier) return 'none';
  
  const toolAccess = tier.toolsAccess.find(tool => tool.toolId === toolId);
  return toolAccess ? toolAccess.accessLevel : 'none';
};

export const formatPrice = (price: number, currency: string = 'IDR'): string => {
  if (price === 0) return 'Gratis';
  
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

export const calculateYearlyDiscount = (monthlyPrice: number): number => {
  const yearlyPrice = monthlyPrice * 12 * 0.8; // 20% discount
  return monthlyPrice * 12 - yearlyPrice;
};
