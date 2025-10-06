'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">Lienka VAPT Tools</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Comprehensive Vulnerability Assessment and Penetration Testing tools 
              for modern cybersecurity professionals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tools</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/tools/network-scanner" className="text-gray-400 hover:text-white">
                  Network Scanner
                </Link>
              </li>
              <li>
                <Link href="/tools/web-vulnerability-scanner" className="text-gray-400 hover:text-white">
                  Web Scanner
                </Link>
              </li>
              <li>
                <Link href="/tools/ssl-analyzer" className="text-gray-400 hover:text-white">
                  SSL Analyzer
                </Link>
              </li>
              <li>
                <Link href="/tools/dns-enumeration" className="text-gray-400 hover:text-white">
                  DNS Enumeration
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/docs" className="text-gray-400 hover:text-white">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/api" className="text-gray-400 hover:text-white">
                  API Reference
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-gray-400 hover:text-white">
                  Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Lienka VAPT Tools. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
