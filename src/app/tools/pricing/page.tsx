"use client";

import { useState } from "react";
import { VAPT_TIERS, formatPrice, calculateYearlyDiscount } from "@/config/vapt-tiers";
import { VAPTTier } from "@/types/vapt-tiers";

// Komponen untuk card pricing
const PricingCard = ({ 
  tier, 
  isYearly, 
  onSelectPlan 
}: { 
  tier: VAPTTier; 
  isYearly: boolean;
  onSelectPlan: (tierId: string) => void;
}) => {
  const monthlyPrice = tier.price;
  const yearlyPrice = isYearly ? Math.floor(monthlyPrice * 12 * 0.8) : monthlyPrice * 12;
  const displayPrice = isYearly ? Math.floor(yearlyPrice / 12) : monthlyPrice;
  const savings = isYearly ? calculateYearlyDiscount(monthlyPrice) : 0;

  return (
    <div className={`relative bg-white rounded-2xl shadow-lg p-8 ${tier.isPopular ? 'ring-2 ring-blue-500 scale-105' : ''}`}>
      {tier.isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium">
            Paling Populer
          </span>
        </div>
      )}
      
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.displayName}</h3>
        <div className="mb-4">
          <span className="text-4xl font-bold text-gray-900">
            {formatPrice(displayPrice)}
          </span>
          {tier.price > 0 && (
            <span className="text-gray-500 ml-2">
              /{isYearly ? 'bulan (ditagih tahunan)' : 'bulan'}
            </span>
          )}
        </div>
        
        {isYearly && savings > 0 && (
          <div className="text-green-600 text-sm font-medium">
            Hemat {formatPrice(savings)} per tahun
          </div>
        )}
        
        <p className="text-gray-600 mt-4">{tier.description}</p>
      </div>

      {/* Features */}
      <div className="space-y-4 mb-8">
        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">Fitur Utama:</h4>
          <ul className="space-y-3">
            {tier.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <span className="text-gray-900 font-medium">{feature.name}</span>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Limitations */}
        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">Batasan:</h4>
          <ul className="space-y-2">
            {tier.limitations.map((limitation, index) => (
              <li key={index} className="flex items-center text-sm text-gray-600">
                <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                {limitation.description}
              </li>
            ))}
          </ul>
        </div>

        {/* Tools Access */}
        <div className="border-t pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">Akses Tools:</h4>
          <div className="space-y-2">
            {tier.toolsAccess.map((tool, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-gray-900">{tool.toolName}</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  tool.accessLevel === 'full' ? 'bg-green-100 text-green-800' :
                  tool.accessLevel === 'advanced' ? 'bg-blue-100 text-blue-800' :
                  tool.accessLevel === 'standard' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {tool.accessLevel === 'full' ? 'Penuh' :
                   tool.accessLevel === 'advanced' ? 'Lanjutan' :
                   tool.accessLevel === 'standard' ? 'Standar' : 'Dasar'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={() => onSelectPlan(tier.id)}
        className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
          tier.isPopular
            ? 'bg-blue-600 text-white hover:bg-blue-700'
            : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
        }`}
      >
        {tier.price === 0 ? 'Mulai Gratis' : 'Pilih Paket'}
      </button>
    </div>
  );
};

// Komponen untuk FAQ
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Apa yang dimaksud dengan VAPT Tools?",
      answer: "VAPT Tools adalah kumpulan alat untuk Vulnerability Assessment dan Penetration Testing yang membantu mengidentifikasi kerentanan keamanan dalam sistem, aplikasi web, dan infrastruktur jaringan Anda."
    },
    {
      question: "Apakah saya bisa upgrade atau downgrade paket kapan saja?",
      answer: "Ya, Anda dapat mengubah paket kapan saja. Upgrade akan berlaku segera, sedangkan downgrade akan berlaku pada periode billing berikutnya."
    },
    {
      question: "Bagaimana cara kerja trial gratis?",
      answer: "Paket gratis memberikan akses terbatas ke tools dasar dengan maksimal 5 scan per bulan. Tidak diperlukan kartu kredit untuk memulai."
    },
    {
      question: "Apakah data scan saya aman?",
      answer: "Ya, semua data scan dienkripsi dan disimpan dengan standar keamanan tinggi. Kami tidak menyimpan atau mengakses data sensitif dari target scan Anda."
    },
    {
      question: "Bagaimana dengan dukungan teknis?",
      answer: "Setiap paket memiliki level dukungan yang berbeda, mulai dari dukungan komunitas hingga dedicated support untuk paket Enterprise."
    },
    {
      question: "Apakah ada diskon untuk pembayaran tahunan?",
      answer: "Ya, pembayaran tahunan mendapat diskon 20% dibandingkan pembayaran bulanan."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
        Pertanyaan yang Sering Diajukan
      </h2>
      
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md">
            <button
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span className="font-medium text-gray-900">{faq.question}</span>
              <svg
                className={`w-5 h-5 text-gray-500 transform transition-transform ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {openIndex === index && (
              <div className="px-6 pb-4">
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function VAPTPricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  const handleSelectPlan = (tierId: string) => {
    // Redirect ke halaman checkout atau login
    if (tierId === 'free') {
      window.location.href = '/vapt-tools/dashboard';
    } else {
      window.location.href = `/vapt-tools/checkout?plan=${tierId}&billing=${isYearly ? 'yearly' : 'monthly'}`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Pilih Paket VAPT Tools yang Tepat
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Dapatkan akses ke tools keamanan siber terbaik dengan paket yang sesuai kebutuhan bisnis Anda
          </p>
        </div>
      </div>

      {/* Billing Toggle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <div className="flex">
              <button
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  !isYearly ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setIsYearly(false)}
              >
                Bulanan
              </button>
              <button
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  isYearly ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setIsYearly(true)}
              >
                Tahunan
                <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  Hemat 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {VAPT_TIERS.map((tier) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              isYearly={isYearly}
              onSelectPlan={handleSelectPlan}
            />
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-16">
          <div className="px-6 py-4 bg-gray-50 border-b">
            <h3 className="text-xl font-bold text-gray-900">Perbandingan Fitur Lengkap</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fitur
                  </th>
                  {VAPT_TIERS.map((tier) => (
                    <th key={tier.id} className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {tier.displayName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Scan per Bulan
                  </td>
                  {VAPT_TIERS.map((tier) => (
                    <td key={tier.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {tier.maxScansPerMonth === -1 ? 'Unlimited' : tier.maxScansPerMonth}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Target Maksimal
                  </td>
                  {VAPT_TIERS.map((tier) => (
                    <td key={tier.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {tier.maxTargets === -1 ? 'Unlimited' : tier.maxTargets}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Format Laporan
                  </td>
                  {VAPT_TIERS.map((tier) => (
                    <td key={tier.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {tier.reportFormats.join(', ')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Level Dukungan
                  </td>
                  {VAPT_TIERS.map((tier) => (
                    <td key={tier.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center capitalize">
                      {tier.supportLevel}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <FAQ />

        {/* CTA Section */}
        <div className="text-center mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Masih Ragu? Coba Gratis Dulu!
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Mulai dengan paket gratis dan rasakan sendiri kekuatan VAPT Tools kami
          </p>
          <button
            onClick={() => handleSelectPlan('free')}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Mulai Gratis Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}