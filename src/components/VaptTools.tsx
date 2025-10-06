"use client";

import Link from "next/link";

// Define the tool data
const tools = [
  {
    id: "web-vulnerability-scanner",
    title: "Web Vulnerability Scanner",
    description: "Mengidentifikasi kerentanan pada aplikasi web seperti SQL Injection, XSS, CSRF, dan kerentanan lainnya.",
    icon: (
      <svg className="w-10 h-10 text-purple-700" fill='none' viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    tags: ["Web Security", "OWASP Top 10", "Automated"]
  },
  {
    id: "network-scanner",
    title: "Network Scanner",
    description: "Menganalisis jaringan untuk menemukan host, port terbuka, layanan yang berjalan, dan potensi kerentanan.",
    icon: (
      <svg className="w-10 h-10 text-purple-700" fill='none' viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    tags: ["Network Security", "Port Scanning", "Service Detection"]
  },
  {
    id: "api-security-tester",
    title: "API Security Tester",
    description: "Menguji keamanan API dengan memeriksa otorisasi, autentikasi, dan validasi input.",
    icon: (
      <svg className="w-10 h-10 text-purple-700" fill='none' viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    tags: ["API Security", "REST", "GraphQL"]
  },
  {
    id: "ssl-analyzer",
    title: "SSL/TLS Analyzer",
    description: "Menganalisis konfigurasi SSL/TLS untuk memastikan keamanan koneksi dan sertifikat.",
    icon: (
      <svg className="w-10 h-10 text-purple-700" fill='none' viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    tags: ["SSL/TLS", "Certificate", "Encryption"]
  },
  {
    id: "dns-enumeration",
    title: "DNS Enumeration",
    description: "Melakukan enumerasi DNS untuk menemukan subdomain dan informasi DNS yang berguna.",
    icon: (
      <svg className="w-10 h-10 text-purple-700" fill='none' viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    tags: ["DNS", "Subdomain", "Reconnaissance"]
  },
  {
    id: "whois-lookup",
    title: "WHOIS Lookup",
    description: "Mengumpulkan informasi domain dan registrasi untuk analisis reconnaissance.",
    icon: (
      <svg className="w-10 h-10 text-purple-700" fill='none' viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    tags: ["WHOIS", "Domain Info", "OSINT"]
  }
];

const VaptTools = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            VAPT Tools Komprehensif
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Platform kami menyediakan berbagai alat untuk mendeteksi dan menganalisis kerentanan keamanan di seluruh infrastruktur digital Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => (
            <div 
              key={tool.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                  {tool.icon}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">{tool.title}</h3>
                <p className="text-gray-600 mb-6">{tool.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {tool.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link 
                  href={`/tools/${tool.id}`}
                  className="text-purple-700 font-medium hover:text-purple-900 flex items-center"
                >
                  Pelajari Lebih Lanjut
                  <svg className="w-4 h-4 ml-2" fill='none' viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link 
            href="/tools"
            className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-md font-medium inline-flex items-center transition-colors"
          >
            Lihat Semua Tools
            <svg className="w-5 h-5 ml-2" fill='none' viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default VaptTools;
