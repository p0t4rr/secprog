'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
// SEO metadata will be handled by layout.tsx
import { 
  Shield, 
  Zap, 
  Activity, 
  Lock, 
  Crown, 
  Play, 
  ArrowRight, 
  CheckCircle,
  Globe,
  Server,
  Smartphone,
  Cloud,
  Target,
  Search,
  FileText,
  AlertTriangle,
  Star,
  Users,
  Award,
  TrendingUp,
  Clock,
  Sparkles,
  Rocket,
  Eye,
  ChevronRight
} from 'lucide-react';

// Free tools yang bisa diakses tanpa login
const FREE_TOOLS = [
  {
    id: 'web-vulnerability-scanner',
    name: 'Web Vulnerability Scanner',
    description: 'Comprehensive web application security testing with OWASP Top 10 coverage',
    icon: Search,
    path: '/tools/web-vulnerability-scanner',
    category: 'Web Security',
    limitations: '5 scans/day',
    features: ['OWASP Top 10', 'XSS Detection', 'SQL Injection', 'Professional Report'],
    color: 'emerald'
  },
  {
    id: 'ssl-analyzer',
    name: 'SSL/TLS Analyzer',
    description: 'Advanced SSL certificate and TLS configuration security analysis',
    icon: Lock,
    path: '/tools/ssl-analyzer',
    category: 'Infrastructure',
    limitations: '10 checks/day',
    features: ['Certificate Validation', 'Cipher Analysis', 'Protocol Testing', 'Compliance Check', 'Expiry alerts'],
    color: 'blue'
  },
  {
    id: 'whois-lookup',
    name: 'WHOIS Lookup',
    description: 'Comprehensive domain intelligence and reconnaissance tool',
    icon: FileText,
    path: '/tools/whois-lookup',
    category: 'Information Gathering',
    limitations: 'Tanpa history',
    features: ['Domain Info', 'DNS Records', 'Historical Data', 'Threat Intel'],
    color: 'purple'
  }
];

// Premium tools yang memerlukan login
const PREMIUM_TOOLS = [
  {
    id: 'advanced-web-scanner',
    name: 'Advanced Web Scanner',
    description: 'Pemindaian web lengkap dengan AI-powered detection',
    icon: Globe,
    features: ['Unlimited scanning', 'AI vulnerability detection', 'Custom payloads', 'Advanced reporting', 'API integration'],
    category: 'Web Security',
    tier: 'Professional',
    color: 'blue'
  },
  {
    id: 'network-scanner',
    name: 'Network Infrastructure Scanner',
    description: 'Pemindaian jaringan dan infrastruktur komprehensif',
    icon: Server,
    features: ['Port scanning', 'Service detection', 'OS fingerprinting', 'Network mapping', 'Vulnerability assessment'],
    category: 'Network Security',
    tier: 'Professional',
    color: 'indigo'
  },
  {
    id: 'api-security-tester',
    name: 'API Security Testing Suite',
    description: 'Testing keamanan API dengan OWASP API Top 10',
    icon: Zap,
    features: ['REST/GraphQL testing', 'Authentication bypass', 'Rate limiting tests', 'API fuzzing', 'Automated testing'],
    category: 'API Security',
    tier: 'Enterprise',
    color: 'violet'
  },
  {
    id: 'mobile-app-scanner',
    name: 'Mobile App Security Scanner',
    description: 'Analisis keamanan aplikasi mobile (Android/iOS)',
    icon: Smartphone,
    features: ['Static analysis', 'Dynamic testing', 'Binary analysis', 'Privacy assessment', 'Compliance checking'],
    category: 'Mobile Security',
    tier: 'Enterprise',
    color: 'pink'
  },
  {
    id: 'cloud-security-auditor',
    name: 'Cloud Security Auditor',
    description: 'Audit keamanan cloud infrastructure (AWS, Azure, GCP)',
    icon: Cloud,
    features: ['IAM analysis', 'Storage security', 'Network configuration', 'Compliance checks', 'Multi-cloud support'],
    category: 'Cloud Security',
    tier: 'Enterprise',
    color: 'cyan'
  },
  {
    id: 'threat-intelligence',
    name: 'Threat Intelligence Platform',
    description: 'Real Time threat intelligence dan IOC monitoring',
    icon: Target,
    features: ['IOC feeds', 'Threat hunting', 'Attribution analysis', 'Custom alerts', 'Real Time monitoring'],
    category: 'Threat Intelligence',
    tier: 'Enterprise',
    color: 'orange'
  }
];

export default function VAPTToolsPage() {
  // const { data: session, status } = useSession();
  const session = null; // Temporarily disable session for production stability
  const status = 'unauthenticated';
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  useEffect(() => {
    // Set loading false immediately when session status is determined or after max 2 seconds
    const timer = setTimeout(() => setLoading(false), 2000);
    
    if ((status as string) !== 'loading') {
      setLoading(false);
      clearTimeout(timer);
    }
    
    return () => clearTimeout(timer);
  }, [status]);

  const handleFreeToolAccess = (toolPath: string) => {
    router.push(toolPath);
  };

  const handlePremiumToolAccess = (toolId: string) => {
    setSelectedTool(toolId);
    setShowLoginPrompt(true);
  };

  const handleLoginRedirect = () => {
    router.push('/tools/login?redirect=/dashboard');
  };

  const handleDashboardAccess = () => {
    if (session) {
      router.push('/dashboard');
    } else {
      router.push('/tools/login?redirect=/dashboard');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/20 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>
        
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]"></div>
        
        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="relative mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-2xl">
                <Shield className="h-12 w-12 text-white animate-pulse" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <Zap className="h-4 w-4 text-white animate-bounce" />
              </div>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
                VAPT Tools Platform
              </h1>
              <p className="text-blue-100 text-lg">Memuat platform keamanan canggih...</p>
              
              <div className="flex items-center justify-center space-x-2 mt-6">
                <Activity className="h-6 w-6 animate-spin text-cyan-400" />
                <Shield className="h-6 w-6 animate-pulse text-blue-400" />
                <Target className="h-6 w-6 animate-bounce text-purple-400" />
              </div>
              
              <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 inline-block">
                <span className="text-white/80 text-sm font-medium">Initializing Security Tools...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white relative">
      {/* SEO optimized with Next.js 14 metadata API */}

      {/* Optimized Background for better PageSpeed */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-red-900 to-red-800"></div>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>
      
      {/* Animated floating elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-red-500/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-red-600/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-10 w-24 h-24 bg-red-400/10 rounded-full blur-xl animate-pulse delay-500"></div>
      
      {/* Hero Section with improved contrast and typography */}
      <section className="relative z-10 pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            {/* Logo/Icon with enhanced visibility */}
            <div className="inline-flex items-center justify-center w-28 h-28 bg-white/10 backdrop-blur-md rounded-3xl mb-8 shadow-2xl border border-white/20 relative">
              <Shield className="h-14 w-14 text-white drop-shadow-lg" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
            </div>
            
            {/* Main heading with high contrast and better typography */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              <span className="block font-extrabold">VAPT Tools</span>
              <span className="block bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent font-light">
                Platform
              </span>
            </h1>
            
            {/* Subtitle with enhanced readability */}
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed font-light">
              Platform cyber security paling lengkap di Indonesia! Ada tools demo gratis yang bisa langsung dicoba,
              <br className="hidden md:block" />
              plus suite premium buat yang butuh fitur enterprise. Gak ribet, langsung pakai!
            </p>
            
            {/* Trust indicators with better contrast */}
            <div className="flex flex-wrap justify-center items-center gap-8 mb-12 text-blue-200">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Users className="h-5 w-5 text-cyan-300" />
                <span className="text-sm font-semibold text-white">2,500+ Pengguna Aktif</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-slate-400">
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span className="font-medium">Gak perlu kartu kredit</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="font-medium">Akses instan</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Star className="w-4 h-4 text-blue-400" />
                  <span className="font-medium">Tools gratis selamanya!</span>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Lock className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-semibold text-white">Business Hours Support</span>
              </div>
            </div>
            
            {/* Enhanced CTA Buttons with attractive positioning */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
              <button
                onClick={handleDashboardAccess}
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:rotate-1"
              >
                <Rocket className="h-6 w-6 group-hover:animate-bounce" />
                {session ? 'Buka Dashboard' : 'Mulai Gratis Sekarang!'}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={handleLoginRedirect}
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-black to-red-900 hover:from-red-900 hover:to-black text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:-rotate-1"
              >
                <Crown className="h-6 w-6 group-hover:animate-pulse" />
Login Premium
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => document.getElementById('free-tools')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white/20 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105"
              >
                <Eye className="h-5 w-5 inline mr-2" />
                Coba Tools Demo Dulu
              </button>
            </div>
            
          </div>
        </div>
      </section>


      {/* Free Tools Section */}
      <section id="free-tools" className="relative z-10 py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Play className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-800">Tools Demo Gratis</h2>
                <p className="text-slate-600">Langsung coba aja, gak perlu login atau daftar-daftar ribet!</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {FREE_TOOLS.map((tool) => {
              const IconComponent = tool.icon;
              return (
                <div key={tool.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-red-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      <CheckCircle className="h-4 w-4" />
                      GRATIS!
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{tool.name}</h3>
                  <p className="text-slate-600 mb-4">{tool.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium text-slate-700 mb-2">Fitur yang bisa dicoba:</div>
                    <ul className="space-y-1">
                      {tool.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-slate-600">
                          <CheckCircle className="h-3 w-3 text-red-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-4 p-3 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex items-center gap-2 text-red-700 text-sm">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="font-medium">Batasan versi gratis:</span>
                    </div>
                    <p className="text-red-600 text-sm mt-1">{tool.limitations}</p>
                  </div>
                  
                  <button
                    onClick={() => handleFreeToolAccess(tool.path)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300"
                  >
                    <Play className="h-4 w-4" />
                    Coba Sekarang!
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm font-medium">
              <CheckCircle className="h-4 w-4" />
              Semua tools demo bisa langsung dipakai tanpa daftar-daftar!
            </div>
          </div>
        </div>
      </section>

      {/* Premium Tools Section */}
      <section className="relative z-10 py-16 bg-gradient-to-br from-red-50 to-red-100">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-black rounded-xl flex items-center justify-center">
                <Crown className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-800">Premium Security Suite</h2>
                <p className="text-slate-600">Tools enterprise dengan fitur lengkap dan akses unlimited. Cocok buat yang serius!</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {PREMIUM_TOOLS.map((tool) => {
              const IconComponent = tool.icon;
              return (
                <div key={tool.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-red-100 relative overflow-hidden">
                  {/* Premium Badge */}
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-red-600 to-black text-white px-3 py-1 rounded-bl-xl text-xs font-bold">
                    {tool.tier}
                  </div>
                  
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-200 rounded-xl flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      <Lock className="h-4 w-4" />
                      PREMIUM
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{tool.name}</h3>
                  <p className="text-slate-600 mb-4">{tool.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium text-slate-700 mb-2">Fitur premium:</div>
                    <ul className="space-y-1">
                      {tool.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-slate-600">
                          <Star className="h-3 w-3 text-red-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button
                    onClick={() => handlePremiumToolAccess(tool.id)}
                    className="w-full bg-gradient-to-r from-red-600 to-black hover:from-red-700 hover:to-red-900 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300"
                  >
                    <Crown className="h-4 w-4" />
                    Akses Premium
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Lock className="h-4 w-4" />
              Tools premium butuh login dan langganan aktif ya!
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleLoginRedirect}
                className="bg-gradient-to-r from-red-600 to-black hover:from-red-700 hover:to-red-900 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all duration-300"
              >
Login
              </button>
              <button
                onClick={() => router.push('/pricing')}
                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-6 py-2 rounded-lg font-semibold transition-all duration-300"
              >
Lihat Harga
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Crown className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Akses Tool Premium</h3>
              <p className="text-slate-600">Tool ini butuh akun premium buat akses fitur lengkapnya nih!</p>
            </div>
            
            <div className="space-y-4">
              <button
                onClick={handleLoginRedirect}
                className="w-full bg-gradient-to-r from-red-600 to-black hover:from-red-700 hover:to-red-900 text-white py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300"
              >
                <Crown className="h-4 w-4" />
Login / Daftar 🐞
              </button>
              
              <button
                onClick={() => setShowLoginPrompt(false)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 px-4 rounded-xl font-semibold transition-all duration-300"
              >
Kembali Dulu
              </button>
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-500">
                Atau coba{' '}
                <button
                  onClick={() => {
                    setShowLoginPrompt(false);
                    document.getElementById('free-tools')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-red-600 hover:text-red-700 font-medium"
                >
                  tools demo gratis
                </button>
                {' '}dulu aja! 🐞
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hidden SEO Content */}
      <div className="sr-only">
        <h1>VAPT Tools Dashboard - Platform Keamanan Siber Enterprise</h1>
        <p>
          Platform VAPT (Vulnerability Assessment and Penetration Testing) terlengkap di Indonesia 
          untuk pengujian keamanan infrastruktur modern. Dilengkapi dengan tools scanning canggih, 
          monitoring Real Time, analisis kerentanan, dan compliance reporting untuk enterprise.
        </p>
        <h2>Fitur Utama VAPT Tools</h2>
        <ul>
          <li>Web Application Security Scanner</li>
          <li>Network Vulnerability Assessment</li>
          <li>API Security Testing</li>
          <li>Cloud Security Audit</li>
          <li>Mobile Application Security Testing</li>
          <li>Database Security Scanner</li>
          <li>SSL/TLS Configuration Checker</li>
          <li>DNS Security Analysis</li>
          <li>Email Security Testing</li>
          <li>Real Time Security Monitoring</li>
          <li>Compliance Reporting (ISO 27001, PCI DSS, GDPR)</li>
          <li>Threat Intelligence Integration</li>
        </ul>
        <h2>Keunggulan Platform Lienka VAPT</h2>
        <p>
          Platform keamanan siber yang dirancang khusus untuk kebutuhan enterprise di Indonesia. 
          Menyediakan solusi lengkap untuk vulnerability assessment, penetration testing, 
          dan continuous security monitoring dengan standar internasional.
        </p>
      </div>
    </main>
  );
}