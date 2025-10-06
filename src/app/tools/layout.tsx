import { Metadata } from 'next';
import dynamic from "next/dynamic";

// Import Header component
const Header = dynamic(() => import("@/components/HeaderIntegrator"), { ssr: true });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: true });

// SEO-optimized metadata for PageSpeed and search engines
export const metadata: Metadata = {
  title: 'VAPT Tools Platform - Advanced Cybersecurity Testing Suite | Lienka Security',
  description: 'Professional VAPT (Vulnerability Assessment & Penetration Testing) tools platform with free demos and enterprise-grade security testing solutions for Indonesian businesses.',
  keywords: 'VAPT tools, penetration testing, vulnerability assessment, cybersecurity tools, security scanner, web security, network security, API testing, Indonesia',
  openGraph: {
    title: 'VAPT Tools Platform - Advanced Cybersecurity Testing Suite',
    description: 'Professional VAPT tools with free demos and enterprise solutions',
    type: 'website',
    locale: 'id_ID',
  },
  robots: 'index, follow',
  alternates: {
    canonical: 'https://lienka.my.id/vapt-tools'
  }
};

export default function VAPTToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Add Header */}
      <Header />
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "Lienka VAPT Tools Dashboard",
            "description": "Platform VAPT (Vulnerability Assessment and Penetration Testing) terlengkap untuk pengujian keamanan infrastruktur modern",
            "url": "https://lienka.my.id/vapt-tools",
            "applicationCategory": "SecurityApplication",
            "operatingSystem": "Web Browser",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "IDR",
              "availability": "https://schema.org/InStock"
            },
            "provider": {
              "@type": "Organization",
              "name": "Lienka Security",
              "url": "https://lienka.my.id",
              "logo": "https://lienka.my.id/logo.png",
              "sameAs": [
                "https://linkedin.com/company/lienka-security",
                "https://twitter.com/LienkaSecurity"
              ]
            },
            "featureList": [
              "Vulnerability Assessment",
              "Penetration Testing", 
              "Network Security Scanning",
              "Web Application Security Testing",
              "API Security Testing",
              "Cloud Security Audit",
              "Real Time Monitoring",
              "Compliance Reporting"
            ],
            "screenshot": "https://lienka.my.id/images/vapt-tools-screenshot.jpg",
            "softwareVersion": "2.0",
            "datePublished": "2024-01-01",
            "dateModified": new Date().toISOString(),
            "inLanguage": "id-ID",
            "isAccessibleForFree": true
          })
        }}
      />
      
      {/* Organization Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Lienka Security",
            "url": "https://lienka.my.id",
            "logo": "https://lienka.my.id/logo.png",
            "description": "Platform keamanan siber terdepan di Indonesia yang menyediakan solusi VAPT, monitoring, dan compliance untuk enterprise",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "ID",
              "addressLocality": "Jakarta"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+62-21-xxx-xxxx",
              "contactType": "customer service",
              "availableLanguage": ["Indonesian", "English"]
            },
            "sameAs": [
              "https://linkedin.com/company/lienka-security",
              "https://twitter.com/LienkaSecurity"
            ]
          })
        }}
      />

      {/* Breadcrumb Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://lienka.my.id"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "VAPT Tools",
                "item": "https://lienka.my.id/vapt-tools"
              }
            ]
          })
        }}
      />

      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Apa itu VAPT Tools?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "VAPT Tools adalah platform Vulnerability Assessment and Penetration Testing yang menyediakan tools lengkap untuk pengujian keamanan infrastruktur IT, termasuk web application scanning, network security testing, dan compliance auditing."
                }
              },
              {
                "@type": "Question", 
                "name": "Apakah VAPT Tools gratis?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Lienka VAPT Tools menyediakan tier gratis dengan fitur dasar, serta paket premium dan enterprise dengan fitur advanced dan unlimited scanning untuk kebutuhan bisnis yang lebih besar."
                }
              },
              {
                "@type": "Question",
                "name": "Tools keamanan apa saja yang tersedia?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Platform ini menyediakan Web Application Scanner, Network Vulnerability Assessment, API Security Testing, Cloud Security Audit, Mobile App Security Testing, Database Scanner, SSL/TLS Checker, DNS Security Analysis, dan banyak lagi."
                }
              }
            ]
          })
        }}
      />

      {children}
      
      {/* Add Footer */}
      <Footer />
    </>
  );
}