"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  BarChart3, 
  ArrowLeft,
  Download,
  FileText,
  Calendar,
  Filter,
  Eye,
  Share,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Bug,
  Shield,
  Globe,
  Network,
  Database,
  PieChart,
  Activity
} from "lucide-react";

interface Report {
  id: string;
  title: string;
  type: 'web' | 'network' | 'api' | 'comprehensive';
  target: string;
  status: 'completed' | 'generating' | 'failed';
  createdAt: string;
  vulnerabilities: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  score: number;
  duration: string;
}

interface DashboardStats {
  totalReports: number;
  totalVulnerabilities: number;
  averageScore: number;
  trendsUp: boolean;
  lastScanDate: string;
}

export default function VAPTReporting() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [reports, setReports] = useState<Report[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalReports: 0,
    totalVulnerabilities: 0,
    averageScore: 0,
    trendsUp: false,
    lastScanDate: ''
  });
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('30days');

  useEffect(() => {
    // Check authentication
    const session = localStorage.getItem("vapt_session");
    if (!session) {
      router.push("/vapt-tools/login");
      return;
    }
    setIsAuthenticated(true);
    loadReports();
    loadStats();
  }, [router]);

  const loadReports = () => {
    // Mock reports data
    const mockReports: Report[] = [
      {
        id: '1',
        title: 'Web Application Security Assessment',
        type: 'web',
        target: 'https://example.com',
        status: 'completed',
        createdAt: '2024-01-15T14:30:00Z',
        vulnerabilities: { critical: 2, high: 5, medium: 8, low: 12 },
        score: 65,
        duration: '45 minutes'
      },
      {
        id: '2',
        title: 'Network Infrastructure Scan',
        type: 'network',
        target: '192.168.1.0/24',
        status: 'completed',
        createdAt: '2024-01-14T10:15:00Z',
        vulnerabilities: { critical: 0, high: 2, medium: 6, low: 8 },
        score: 78,
        duration: '25 minutes'
      },
      {
        id: '3',
        title: 'API Security Testing Report',
        type: 'api',
        target: 'https://api.example.com',
        status: 'completed',
        createdAt: '2024-01-13T16:45:00Z',
        vulnerabilities: { critical: 1, high: 3, medium: 4, low: 6 },
        score: 72,
        duration: '30 minutes'
      },
      {
        id: '4',
        title: 'Comprehensive Security Audit',
        type: 'comprehensive',
        target: 'Multiple targets',
        status: 'generating',
        createdAt: '2024-01-15T18:00:00Z',
        vulnerabilities: { critical: 0, high: 0, medium: 0, low: 0 },
        score: 0,
        duration: 'In progress'
      }
    ];
    
    setReports(mockReports);
  };

  const loadStats = () => {
    setStats({
      totalReports: 24,
      totalVulnerabilities: 156,
      averageScore: 73,
      trendsUp: true,
      lastScanDate: '2024-01-15T14:30:00Z'
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'web': return <Globe className="w-5 h-5" />;
      case 'network': return <Network className="w-5 h-5" />;
      case 'api': return <Database className="w-5 h-5" />;
      case 'comprehensive': return <Shield className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'web': return 'bg-blue-100 text-blue-800';
      case 'network': return 'bg-green-100 text-green-800';
      case 'api': return 'bg-purple-100 text-purple-800';
      case 'comprehensive': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'generating': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'failed': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getTotalVulnerabilities = (vulns: Report['vulnerabilities']) => {
    return vulns.critical + vulns.high + vulns.medium + vulns.low;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const downloadReport = (reportId: string) => {
    // Mock download functionality
    const report = reports.find(r => r.id === reportId);
    if (report) {
      alert(`Downloading report: ${report.title}`);
    }
  };

  const filteredReports = reports.filter(report => {
    if (filterType === 'all') return true;
    return report.type === filterType;
  });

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
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link href="/vapt-tools/dashboard" className="text-gray-400 hover:text-white mr-4">
                <ArrowLeft className="w-6 h-6" />
              </Link>
              <BarChart3 className="w-8 h-8 text-orange-500 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-white">Security Reports & Analytics</h1>
                <p className="text-gray-400 text-sm">Comprehensive security assessment reports and trends</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Share className="w-5 h-5" />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Reports</p>
                <p className="text-3xl font-bold text-white">{stats.totalReports}</p>
              </div>
              <div className="bg-blue-600 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-green-400">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span className="text-sm">+12% this month</span>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Vulnerabilities</p>
                <p className="text-3xl font-bold text-white">{stats.totalVulnerabilities}</p>
              </div>
              <div className="bg-red-600 p-3 rounded-lg">
                <Bug className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-red-400">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span className="text-sm">+8 new this week</span>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Average Score</p>
                <p className={`text-3xl font-bold ${getScoreColor(stats.averageScore)}`}>{stats.averageScore}</p>
              </div>
              <div className="bg-yellow-600 p-3 rounded-lg">
                <PieChart className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-green-400">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span className="text-sm">+5 points improved</span>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Last Scan</p>
                <p className="text-lg font-bold text-white">2 hours ago</p>
              </div>
              <div className="bg-green-600 p-3 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-gray-400">
              <Clock className="w-4 h-4 mr-1" />
              <span className="text-sm">Web application scan</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 mb-8">
          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <Filter className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-white font-medium">Filters:</span>
                </div>
                
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="all">All Types</option>
                  <option value="web">Web Scans</option>
                  <option value="network">Network Scans</option>
                  <option value="api">API Tests</option>
                  <option value="comprehensive">Comprehensive</option>
                </select>
                
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="7days">Last 7 days</option>
                  <option value="30days">Last 30 days</option>
                  <option value="90days">Last 90 days</option>
                  <option value="all">All time</option>
                </select>
              </div>
              
              <div className="text-gray-400 text-sm">
                Showing {filteredReports.length} of {reports.length} reports
              </div>
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h2 className="text-xl font-bold text-white">Security Reports</h2>
          </div>
          
          <div className="p-6">
            {filteredReports.length > 0 ? (
              <div className="space-y-4">
                {filteredReports.map((report) => (
                  <div key={report.id} className="bg-gray-700 rounded-lg p-6 border border-gray-600">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start">
                        <div className="mr-4">
                          {getTypeIcon(report.type)}
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-lg mb-1">{report.title}</h3>
                          <p className="text-gray-400 text-sm mb-2">{report.target}</p>
                          <div className="flex items-center space-x-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(report.type)}`}>
                              {report.type.toUpperCase()}
                            </span>
                            <div className="flex items-center text-gray-400 text-sm">
                              {getStatusIcon(report.status)}
                              <span className="ml-1 capitalize">{report.status}</span>
                            </div>
                            <span className="text-gray-400 text-sm">{formatDate(report.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${getScoreColor(report.score)}`}>
                          {report.status === 'completed' ? report.score : '--'}
                        </div>
                        <div className="text-gray-400 text-sm">Security Score</div>
                      </div>
                    </div>
                    
                    {report.status === 'completed' && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center p-3 bg-red-900/20 rounded-lg">
                          <div className="text-red-400 font-bold text-lg">{report.vulnerabilities.critical}</div>
                          <div className="text-red-300 text-xs">Critical</div>
                        </div>
                        <div className="text-center p-3 bg-orange-900/20 rounded-lg">
                          <div className="text-orange-400 font-bold text-lg">{report.vulnerabilities.high}</div>
                          <div className="text-orange-300 text-xs">High</div>
                        </div>
                        <div className="text-center p-3 bg-yellow-900/20 rounded-lg">
                          <div className="text-yellow-400 font-bold text-lg">{report.vulnerabilities.medium}</div>
                          <div className="text-yellow-300 text-xs">Medium</div>
                        </div>
                        <div className="text-center p-3 bg-green-900/20 rounded-lg">
                          <div className="text-green-400 font-bold text-lg">{report.vulnerabilities.low}</div>
                          <div className="text-green-300 text-xs">Low</div>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-600">
                      <div className="flex items-center text-gray-400 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>Duration: {report.duration}</span>
                        {report.status === 'completed' && (
                          <>
                            <span className="mx-2">•</span>
                            <span>{getTotalVulnerabilities(report.vulnerabilities)} total vulnerabilities</span>
                          </>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => setSelectedReport(report)}
                          className="text-blue-400 hover:text-blue-300 transition-colors text-sm flex items-center"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View Details
                        </button>
                        {report.status === 'completed' && (
                          <button 
                            onClick={() => downloadReport(report.id)}
                            className="text-green-400 hover:text-green-300 transition-colors text-sm flex items-center"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BarChart3 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No reports found</p>
                <p className="text-gray-500 text-sm">Try adjusting your filters or run a new scan</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}