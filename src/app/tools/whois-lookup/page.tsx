"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Search, 
  Play, 
  Square,
  ArrowLeft,
  Settings,
  Download,
  RefreshCw,
  Globe,
  Calendar,
  User,
  Building,
  Mail,
  Phone,
  Eye,
  Copy
} from "lucide-react";

interface WhoisResult {
  domain: string;
  registrar: {
    name: string;
    url: string;
    abuseEmail: string;
    abusePhone: string;
  };
  registrant: {
    name: string;
    organization: string;
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    };
  };
  dates: {
    created: string;
    updated: string;
    expires: string;
  };
  nameservers: string[];
  status: string[];
  dnssec: boolean;
  rawData: string;
}

export default function WhoisLookup() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [domain, setDomain] = useState("");
  const [isLooking, setIsLooking] = useState(false);
  const [whoisResult, setWhoisResult] = useState<WhoisResult | null>(null);

  useEffect(() => {
    const session = localStorage.getItem("vapt_session");
    if (!session) {
      router.push("/vapt-tools/login");
      return;
    }
    setIsAuthenticated(true);
  }, [router]);

  const startWhoisLookup = async () => {
    if (!domain) return;
    
    setIsLooking(true);
    setWhoisResult(null);
    
    // Simulate lookup
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const mockResult: WhoisResult = {
      domain: domain.toLowerCase(),
      registrar: {
        name: "Example Registrar Inc.",
        url: "https://www.example-registrar.com",
        abuseEmail: "abuse@example-registrar.com",
        abusePhone: "+1.2025551234"
      },
      registrant: {
        name: "John Doe",
        organization: "Example Organization",
        email: "admin@" + domain.toLowerCase(),
        phone: "+1.2025551234",
        address: {
          street: "123 Example Street",
          city: "Example City",
          state: "CA",
          postalCode: "90210",
          country: "US"
        }
      },
      dates: {
        created: "2020-01-15T00:00:00Z",
        updated: "2023-12-01T00:00:00Z",
        expires: "2025-01-15T00:00:00Z"
      },
      nameservers: [
        "ns1." + domain.toLowerCase(),
        "ns2." + domain.toLowerCase()
      ],
      status: [
        "clientTransferProhibited",
        "clientUpdateProhibited"
      ],
      dnssec: Math.random() > 0.5,
      rawData: `Domain Name: ${domain.toUpperCase()}
Creation Date: 2020-01-15T00:00:00Z
Registry Expiry Date: 2025-01-15T00:00:00Z
Registrar: Example Registrar Inc.`
    };

    setWhoisResult(mockResult);
    setIsLooking(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4"></div>
          <p className="text-white">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link href="/vapt-tools/dashboard" className="text-gray-400 hover:text-white mr-4">
                <ArrowLeft className="w-6 h-6" />
              </Link>
              <Search className="w-8 h-8 text-blue-500 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-white">WHOIS Lookup</h1>
                <p className="text-gray-400 text-sm">Domain registration information</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-gray-800 rounded-lg border border-gray-700 mb-8">
          <div className="p-6">
            <div className="flex gap-4">
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="example.com"
                className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isLooking}
              />
              <button
                onClick={startWhoisLookup}
                disabled={!domain || isLooking}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center"
              >
                {isLooking ? <RefreshCw className="w-5 h-5 mr-2 animate-spin" /> : <Play className="w-5 h-5 mr-2" />}
                {isLooking ? 'Looking up...' : 'Lookup'}
              </button>
            </div>
          </div>
        </div>

        {whoisResult && (
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-lg border border-gray-700">
              <div className="p-6 border-b border-gray-700">
                <h2 className="text-xl font-bold text-white">Domain Information</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-900/20 rounded-lg">
                    <Calendar className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-white font-semibold">Created</div>
                    <div className="text-gray-300 text-sm">{formatDate(whoisResult.dates.created)}</div>
                  </div>
                  <div className="text-center p-4 bg-green-900/20 rounded-lg">
                    <RefreshCw className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-white font-semibold">Updated</div>
                    <div className="text-gray-300 text-sm">{formatDate(whoisResult.dates.updated)}</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-900/20 rounded-lg">
                    <Calendar className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <div className="text-white font-semibold">Expires</div>
                    <div className="text-gray-300 text-sm">{formatDate(whoisResult.dates.expires)}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg border border-gray-700">
              <div className="p-6 border-b border-gray-700">
                <h2 className="text-xl font-bold text-white">Registrar Information</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="space-y-2 text-sm">
                      <div><span className="text-gray-400">Name:</span> <span className="text-white">{whoisResult.registrar.name}</span></div>
                      <div><span className="text-gray-400">Website:</span> <span className="text-blue-400">{whoisResult.registrar.url}</span></div>
                    </div>
                  </div>
                  <div>
                    <div className="space-y-2 text-sm">
                      <div><span className="text-gray-400">Abuse Email:</span> <span className="text-white">{whoisResult.registrar.abuseEmail}</span></div>
                      <div><span className="text-gray-400">Abuse Phone:</span> <span className="text-white">{whoisResult.registrar.abusePhone}</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg border border-gray-700">
              <div className="p-6 border-b border-gray-700">
                <h2 className="text-xl font-bold text-white">Technical Details</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-gray-300 font-medium mb-3">Nameservers</h3>
                    <div className="space-y-1">
                      {whoisResult.nameservers.map((ns, index) => (
                        <div key={index} className="text-white font-mono text-sm bg-gray-700 px-3 py-2 rounded">
                          {ns}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-gray-300 font-medium mb-3">Status</h3>
                    <div className="space-y-1">
                      {whoisResult.status.map((status, index) => (
                        <div key={index} className="text-white text-sm bg-blue-900/20 px-3 py-2 rounded">
                          {status}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <span className={`px-3 py-1 rounded text-sm font-medium ${whoisResult.dnssec ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
                        DNSSEC: {whoisResult.dnssec ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}