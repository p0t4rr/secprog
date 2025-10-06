'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Head from 'next/head';
import { 
  Shield, 
  Zap, 
  Activity, 
  Lock, 
  Unlock, 
  Crown, 
  Play, 
  ArrowRight, 
  CheckCircle, 
  XCircle,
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
    description: 'Pemindaian kerentanan web dasar dengan fitur terbatas',
    icon: Search,
    path: '/vapt-tools/web-vulnerability-scanner',
    category: 'Web Security',
    limitations: 'Maksimal 5 URL per hari',
    features: ['Basic OWASP Top 10', 'Simple vulnerability detection', 'Basic reporting'],
    color: 'emerald'
  },
  {
    id: 'ssl-analyzer',
    name: 'SSL/TLS Analyzer',
    description: 'Analisis konfigurasi SSL/TLS certificate',
    icon: Lock,
    path: '/vapt-tools/ssl-analyzer',
    category: 'Infrastructure',
    limitations: 'Analisis dasar saja',
    features: ['Certificate validation', 'Basic SSL configuration check', 'Expiry alerts'],
    color: 'blue'
  },
  {
    id: 'whois-lookup',
    name: 'WHOIS Lookup',
    description: 'Informasi domain dan registrar',
    icon: FileText,
    path: '/vapt-tools/whois-lookup',
    category: 'Information Gathering',
    limitations: 'Tanpa history',
    features: ['Domain information', 'Registrar details', 'Basic DNS lookup'],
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
  const [loading, setLoading] = useState(true);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleFreeToolAccess = (toolPath: string) => {
    router.push(toolPath);
  };

  const handlePremiumToolAccess = (toolId: string) => {
    setSelectedTool(toolId);
    setShowLoginPrompt(true);
  };

  const handleLoginRedirect = () => {
    router.push('/vapt-tools/login?redirect=/vapt-tools/dashboard');
  };

  const handleDashboardAccess = () => {
    if (session) {
      router.push('/vapt-tools/dashboard');
    } else {
      router.push('/vapt-tools/login?redirect=/vapt-tools/dashboard');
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
      {/* Enhanced SEO Meta Tags */}
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#1e40af" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="canonical" href="https://lienka.my.id/vapt-tools" />
      </Head>

      {/* Enhanced Background with better contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 -z-10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)] -z-10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.2),transparent_50%)] -z-10"></div>
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] -z-10"></div>
      
      {/* Animated floating elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-10 w-24 h-24 bg-cyan-500/10 rounded-full blur-xl animate-pulse delay-500"></div>
      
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
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight tracking-tight">
              <span className="block drop-shadow-lg">VAPT Tools</span>
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent drop-shadow-lg">
                Platform
              </span>
            </h1>
            
            {/* Subtitle with enhanced readability */}
            <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto mb-8 leading-relaxed font-medium drop-shadow-sm">
              Platform keamanan siber terlengkap di Indonesia dengan tools demo gratis dan suite premium untuk enterprise
            </p>
            
            {/* Trust indicators with better contrast */}
            <div className="flex flex-wrap justify-center items-center gap-8 mb-12 text-blue-200">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Users className="h-5 w-5 text-cyan-300" />
                <span className="text-sm font-semibold text-white">10,000+ Pengguna</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Award className="h-5 w-5 text-yellow-300" />
                <span className="text-sm font-semibold text-white">ISO 27001 Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <TrendingUp className="h-5 w-5 text-green-300" />
                <span className="text-sm font-semibold text-white">99.9% Uptime</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock className="h-5 w-5 text-purple-300" />
                <span className="text-sm font-semibold text-white">24/7 Support</span>
              </div>
            </div>
            
            {/* Enhanced CTA Buttons with attractive positioning */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
              <button
                onClick={handleDashboardAccess}
                className="group bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-10 py-5 rounded-2xl font-bold text-xl flex items-center gap-3 transition-all duration-300 shadow-2xl hover:shadow-emerald-500/25 hover:scale-105 transform"
              >
                <Rocket className="h-6 w-6 group-hover:animate-bounce" />
                {session ? 'Buka Dashboard' : 'Mulai Gratis Sekarang'}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={handleLoginRedirect}
                className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-5 rounded-2xl font-bold text-xl flex items-center gap-3 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 hover:scale-105 transform"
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
                Coba Tools Demo
              </button>
            </div>
            
            <p className="text-cyan-200 text-sm mt-6 font-medium bg-white/5 backdrop-blur-sm rounded-full px-6 py-2 inline-block">
              ✨ Tidak perlu kartu kredit • Akses instan • Tools gratis selamanya
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section with enhanced design */}
      <section className="relative z-10 py-20 bg-white/95 backdrop-blur-sm border-y border-slate-200/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="text-5xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">50M+</div>
              <div className="text-slate-700 font-semibold text-lg">Vulnerability Scans</div>
            </div>
            <div className="text-center group">
              <div className="text-5xl font-black bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">99.9%</div>
              <div className="text-slate-700 font-semibold text-lg">Accuracy Rate</div>
            </div>
            <div className="text-center group">
              <div className="text-5xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">24/7</div>
              <div className="text-slate-700 font-semibold text-lg">Real Time Monitoring</div>
            </div>
            <div className="text-center group">
              <div className="text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">500+</div>
              <div className="text-slate-700 font-semibold text-lg">Enterprise Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Tools Section with enhanced cards */}
      <section id="free-tools" className="relative z-10 py-20 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Unlock className="h-8 w-8 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-4xl font-black text-slate-800 mb-2">Tools Demo Gratis</h2>
                  <p className="text-slate-600 text-lg font-medium">Coba langsung tanpa perlu login atau registrasi</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {FREE_TOOLS.map((tool) => {
              const IconComponent = tool.icon;
              const colorClasses: { [key: string]: string } = {
                emerald: 'from-emerald-400 to-emerald-600',
                blue: 'from-blue-400 to-blue-600',
                purple: 'from-purple-400 to-purple-600',
              };
              
              return (
                <div key={tool.id} className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-emerald-100 hover:border-emerald-200 hover:scale-105 transform relative overflow-hidden">
                  {/* Background gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${colorClasses[tool.color]} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold">
                        <CheckCircle className="h-4 w-4" />
                        GRATIS
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-black text-slate-800 mb-3">{tool.name}</h3>
                    <p className="text-slate-600 mb-6 text-lg leading-relaxed">{tool.description}</p>
                    
                    <div className="mb-6">
                      <div className="text-sm font-bold text-slate-700 mb-3">Fitur yang tersedia:</div>
                      <ul className="space-y-2">
                        {tool.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-3 text-sm text-slate-600">
                            <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                            <span className="font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mb-6 p-4 bg-amber-50 rounded-2xl border border-amber-200">
                      <div className="flex items-center gap-2 text-amber-700 text-sm mb-2">
                        <AlertTriangle className="h-4 w-4" />
                        <span className="font-bold">Batasan:</span>
                      </div>
                      <p className="text-amber-600 text-sm font-medium">{tool.limitations}</p>
                    </div>
                    
                    <button
                      onClick={() => handleFreeToolAccess(tool.path)}
                      className="w-full bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white py-4 px-6 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl group-hover:scale-105 transform"
                    >
                      <Play className="h-5 w-5" />
                      Coba Sekarang
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-3 bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full text-lg font-bold shadow-lg">
              <CheckCircle className="h-5 w-5" />
              Semua tools demo dapat digunakan langsung tanpa registrasi
            </div>
          </div>
        </div>
      </section>

      {/* Premium Tools Section with enhanced design */}
      <section className="relative z-10 py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Crown className="h-8 w-8 text-white" />
                </div>
                <div className="text-left">
                  <h2 className="text-4xl font-black text-white mb-2">Premium Security Suite</h2>
                  <p className="text-blue-100 text-lg font-medium">Tools enterprise dengan fitur lengkap dan unlimited access</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {PREMIUM_TOOLS.map((tool) => {
              const IconComponent = tool.icon;
              const colorClasses: { [key: string]: string } = {
                blue: 'from-blue-500 to-indigo-600',
                indigo: 'from-indigo-500 to-purple-600',
                violet: 'from-violet-500 to-purple-600',
                pink: 'from-pink-500 to-rose-600',
                cyan: 'from-cyan-500 to-blue-600',
                orange: 'from-orange-500 to-red-600'
              };
              
              return (
                <div key={tool.id} className="group bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 border border-blue-200/50 hover:border-blue-300/50 hover:scale-105 transform relative overflow-hidden">
                  {/* Premium Badge */}
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-bl-2xl text-sm font-bold">
                    {tool.tier}
                  </div>
                  
                  {/* Background gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${colorClasses[tool.color]} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold">
                        <Lock className="h-4 w-4" />
                        PREMIUM
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-black text-slate-800 mb-3">{tool.name}</h3>
                    <p className="text-slate-600 mb-6 text-lg leading-relaxed">{tool.description}</p>
                    
                    <div className="mb-6">
                      <div className="text-sm font-bold text-slate-700 mb-3">Fitur premium:</div>
                      <ul className="space-y-2">
                        {tool.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-3 text-sm text-slate-600">
                            <Star className="h-4 w-4 text-blue-500 flex-shrink-0" />
                            <span className="font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button
                      onClick={() => handlePremiumToolAccess(tool.id)}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 px-6 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl group-hover:scale-105 transform"
                    >
                      <Crown className="h-5 w-5" />
                      Akses Premium
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-3 bg-blue-100/10 backdrop-blur-sm text-blue-100 px-6 py-3 rounded-full text-lg font-bold mb-8 border border-blue-300/20">
              <Lock className="h-5 w-5" />
              Premium tools memerlukan login dan subscription aktif
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button
                onClick={handleLoginRedirect}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center gap-3 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform"
              >
                <Crown className="h-5 w-5" />
                Login
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => router.push('/pricing')}
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 transform"
              >
                Lihat Harga
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Login Prompt Modal with enhanced design */}
      {showLoginPrompt && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-10 max-w-md w-full shadow-2xl border border-slate-200 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <Crown className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-3">Premium Tool Access</h3>
                <p className="text-slate-600 text-lg leading-relaxed">Tool ini memerlukan akun premium untuk mengakses fitur lengkap</p>
              </div>
              
              <div className="space-y-4">
                <button
                  onClick={handleLoginRedirect}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 px-6 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform"
                >
                  <Crown className="h-5 w-5" />
                  Login
                  <ArrowRight className="h-5 w-5" />
                </button>
                
                <button
                  onClick={() => setShowLoginPrompt(false)}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 transform"
                >
                  Kembali
                </button>
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-sm text-slate-500 leading-relaxed">
                  Atau coba{' '}
                  <button
                    onClick={() => {
                      setShowLoginPrompt(false);
                      document.getElementById('free-tools')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-blue-600 hover:text-blue-700 font-bold underline"
                  >
                    tools demo gratis
                  </button>
                  {' '}terlebih dahulu
                </p>
              </div>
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
          Platform keamanan siber yang dirancang khusus untuk kebutuhan digitalisasi di Indonesia. 
          Menyediakan solusi lengkap untuk vulnerability assessment, penetration testing, 
          dan continuous security monitoring dengan standar internasional.
        </p>
      </div>
    </main>
  );
}