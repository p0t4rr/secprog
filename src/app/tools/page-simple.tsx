"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function VAPTToolsPageSimple() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);

  // Check VAPT session
  useEffect(() => {
    const checkVAPTSession = () => {
      try {
        const sessionData = localStorage.getItem('vapt-session');
        if (sessionData) {
          const userData = JSON.parse(sessionData);
          if (userData.userId && userData.email) {
            setSession(userData);
          }
        }
      } catch (error) {
        console.log('No VAPT session found');
      }
    };

    checkVAPTSession();
  }, []);

  // Handle direct path navigation
  const handleDirectAccess = (path: string, requiresAuth: boolean = false) => {
    if (requiresAuth && !session) {
      router.push(`/vapt-tools/login?redirect=${path}`);
    } else {
      router.push(path);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="h-16 w-16 bg-blue-600 mx-auto mb-4 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl">🛡️</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">VAPT Tools</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Platform komprehensif untuk Vulnerability Assessment dan Penetration Testing. 
            Akses langsung ke tools keamanan siber tanpa perlu login.
          </p>
        </div>

        {/* Status User */}
        <div className="mb-8">
          <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-center space-x-4">
              {session ? (
                <>
                  <span className="text-green-600">👤</span>
                  <span className="text-green-600 font-medium">
                    Selamat datang, {session.name || session.email}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-blue-600">👁️</span>
                  <span className="text-gray-600">Mode Guest - Akses terbatas tersedia</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Web Vulnerability Scanner */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                🌐 Web Vulnerability Scanner
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Gratis</span>
              </h3>
              <p className="text-gray-600 mt-2">
                Pemindaian kerentanan otomatis untuk aplikasi web. Akses langsung tanpa login.
              </p>
            </div>
            <button 
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => handleDirectAccess("/vapt-tools/web-vulnerability-scanner")}
            >
              Mulai Pemindaian →
            </button>
          </div>

          {/* Network Scanner */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                🔗 Network Scanner
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Gratis</span>
              </h3>
              <p className="text-gray-600 mt-2">
                Pemindaian jaringan untuk identifikasi celah keamanan infrastruktur.
              </p>
            </div>
            <button 
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => handleDirectAccess("/vapt-tools/network-scanner")}
            >
              Scan Jaringan →
            </button>
          </div>

          {/* API Security Tester */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                🔌 API Security Tester
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Gratis</span>
              </h3>
              <p className="text-gray-600 mt-2">
                Testing keamanan API endpoints dan authentication mechanisms.
              </p>
            </div>
            <button 
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => handleDirectAccess("/vapt-tools/api-security-tester")}
            >
              Test API →
            </button>
          </div>

          {/* SSL/TLS Analyzer */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                🔒 SSL/TLS Analyzer
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Gratis</span>
              </h3>
              <p className="text-gray-600 mt-2">
                Analisis mendalam konfigurasi SSL/TLS dan sertifikat.
              </p>
            </div>
            <button 
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => handleDirectAccess("/vapt-tools/ssl-analyzer")}
            >
              Analisis SSL →
            </button>
          </div>

          {/* DNS Enumeration */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                🔍 DNS Enumeration
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Gratis</span>
              </h3>
              <p className="text-gray-600 mt-2">
                Enumerasi DNS untuk reconnaissance dan information gathering.
              </p>
            </div>
            <button 
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => handleDirectAccess("/vapt-tools/dns-enumeration")}
            >
              Mulai DNS Enum →
            </button>
          </div>

          {/* WHOIS Lookup */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                📄 WHOIS Lookup
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Gratis</span>
              </h3>
              <p className="text-gray-600 mt-2">
                Informasi domain dan registrar untuk intelligence gathering.
              </p>
            </div>
            <button 
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => handleDirectAccess("/vapt-tools/whois-lookup")}
            >
              WHOIS Lookup →
            </button>
          </div>

          {/* Advanced Reporting */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500 hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                📊 Advanced Reporting
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Login</span>
              </h3>
              <p className="text-gray-600 mt-2">
                Generate laporan keamanan yang komprehensif dan profesional.
              </p>
            </div>
            <button 
              className={`w-full py-2 px-4 rounded-lg transition-colors ${
                session 
                  ? "bg-blue-600 text-white hover:bg-blue-700" 
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              onClick={() => handleDirectAccess("/vapt-tools/reporting", true)}
            >
              {session ? "Buat Laporan →" : "Login untuk Akses →"}
            </button>
          </div>

          {/* Security Controls */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500 hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                🛡️ Security Controls
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Login</span>
              </h3>
              <p className="text-gray-600 mt-2">
                Konfigurasi dan kelola kontrol keamanan untuk perlindungan maksimal.
              </p>
            </div>
            <button 
              className={`w-full py-2 px-4 rounded-lg transition-colors ${
                session 
                  ? "bg-blue-600 text-white hover:bg-blue-700" 
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              onClick={() => handleDirectAccess("/vapt-tools/security-controls", true)}
            >
              {session ? "Pengaturan Keamanan →" : "Login untuk Akses →"}
            </button>
          </div>

          {/* Dashboard */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                📈 Dashboard
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Premium</span>
              </h3>
              <p className="text-gray-600 mt-2">
                Overview lengkap dari semua aktivitas keamanan dan statistik.
              </p>
            </div>
            <button 
              className={`w-full py-2 px-4 rounded-lg transition-colors ${
                session 
                  ? "bg-blue-600 text-white hover:bg-blue-700" 
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              onClick={() => handleDirectAccess("/vapt-tools/dashboard", true)}
            >
              {session ? "Buka Dashboard →" : "Login untuk Dashboard →"}
            </button>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Quick Access Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2 flex items-center gap-2">
              🛡️ Akses Cepat
            </h3>
            <p className="text-blue-700 mb-4">
              Mulai pemindaian keamanan dalam hitungan detik
            </p>
            <div className="space-y-3">
              <button 
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                onClick={() => handleDirectAccess("/vapt-tools/web-vulnerability-scanner")}
              >
                🌐 Quick Web Scan
              </button>
              <button 
                className="w-full border border-blue-300 text-blue-700 py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
                onClick={() => handleDirectAccess("/vapt-tools/network-scanner")}
              >
                🔗 Quick Network Scan
              </button>
            </div>
          </div>

          {/* Authentication Card */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-900 mb-2 flex items-center gap-2">
              {session ? "👤 Akun Terverifikasi" : "🔐 Tingkatkan Akses"}
            </h3>
            <p className="text-green-700 mb-4">
              {session 
                ? "Anda memiliki akses penuh ke semua fitur premium"
                : "Login untuk mengakses fitur advanced dan menyimpan hasil scan"
              }
            </p>
            {session ? (
              <div className="space-y-3">
                <button 
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                  onClick={() => handleDirectAccess("/vapt-tools/dashboard", true)}
                >
                  📊 Buka Dashboard
                </button>
                <button 
                  className="w-full border border-green-300 text-green-700 py-2 px-4 rounded-lg hover:bg-green-50 transition-colors flex items-center justify-center gap-2"
                  onClick={() => handleDirectAccess("/vapt-tools/reporting", true)}
                >
                  📄 Generate Report
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <button 
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                  onClick={() => router.push("/vapt-tools/login?redirect=/vapt-tools")}
                >
                  🔐 Login Sekarang
                </button>
                <button 
                  className="w-full border border-green-300 text-green-700 py-2 px-4 rounded-lg hover:bg-green-50 transition-colors flex items-center justify-center gap-2"
                  onClick={() => router.push("/vapt-tools/register?redirect=/vapt-tools")}
                >
                  👤 Daftar Gratis
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Platform VAPT Terlengkap</h2>
            <p className="text-lg text-gray-600 mb-6">
              Akses tools keamanan siber profesional dengan atau tanpa login
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-8">
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">6+</div>
                <div className="text-gray-600">Tools Gratis</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-gray-600">Akses Tersedia</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
                <div className="text-gray-600">Fungsional</div>
              </div>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-blue-800 text-sm">
                💡 <strong>Tips:</strong> Tools dengan label "Gratis" dapat diakses langsung tanpa login. 
                Tools dengan label "Login" memerlukan autentikasi untuk akses penuh.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}