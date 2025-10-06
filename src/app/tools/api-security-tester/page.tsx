"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Database, 
  Play, 
  Square,
  ArrowLeft,
  Settings,
  Download,
  RefreshCw,
  Key,
  Lock,
  Unlock,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Code,
  Globe,
  Zap,
  FileText,
  Plus,
  Trash2,
  Edit
} from "lucide-react";

interface APIEndpoint {
  id: string;
  method: string;
  url: string;
  headers: { [key: string]: string };
  body?: string;
  auth?: {
    type: 'none' | 'bearer' | 'basic' | 'apikey';
    token?: string;
    username?: string;
    password?: string;
    apikey?: string;
  };
}

interface TestResult {
  id: string;
  endpoint: string;
  method: string;
  testType: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'passed' | 'failed' | 'warning';
  title: string;
  description: string;
  recommendation: string;
  response?: {
    status: number;
    headers: { [key: string]: string };
    body: string;
  };
}

interface ScanProgress {
  current: number;
  total: number;
  stage: string;
  percentage: number;
  testsCompleted: number;
}

export default function APISecurityTester() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [endpoints, setEndpoints] = useState<APIEndpoint[]>([]);
  const [currentEndpoint, setCurrentEndpoint] = useState<APIEndpoint>({
    id: '',
    method: 'GET',
    url: '',
    headers: { 'Content-Type': 'application/json' },
    auth: { type: 'none' }
  });
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState<ScanProgress>({
    current: 0,
    total: 0,
    stage: "",
    percentage: 0,
    testsCompleted: 0
  });
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [activeTab, setActiveTab] = useState<'endpoints' | 'results' | 'history'>('endpoints');

  useEffect(() => {
    // Check authentication
    const session = localStorage.getItem("vapt_session");
    if (!session) {
      router.push("/vapt-tools/login");
      return;
    }
    setIsAuthenticated(true);
    loadSampleEndpoints();
  }, [router]);

  const loadSampleEndpoints = () => {
    // Load sample endpoints
    setEndpoints([
      {
        id: '1',
        method: 'GET',
        url: 'https://api.example.com/users',
        headers: { 'Content-Type': 'application/json' },
        auth: { type: 'bearer', token: 'sample-token' }
      },
      {
        id: '2',
        method: 'POST',
        url: 'https://api.example.com/auth/login',
        headers: { 'Content-Type': 'application/json' },
        body: '{"username": "test", "password": "test123"}',
        auth: { type: 'none' }
      }
    ]);
  };

  const addEndpoint = () => {
    if (!currentEndpoint.url) return;
    
    const newEndpoint = {
      ...currentEndpoint,
      id: Date.now().toString()
    };
    
    setEndpoints([...endpoints, newEndpoint]);
    setCurrentEndpoint({
      id: '',
      method: 'GET',
      url: '',
      headers: { 'Content-Type': 'application/json' },
      auth: { type: 'none' }
    });
  };

  const removeEndpoint = (id: string) => {
    setEndpoints(endpoints.filter(ep => ep.id !== id));
  };

  const startAPITest = async () => {
    if (endpoints.length === 0) return;
    
    setIsScanning(true);
    setTestResults([]);
    
    const testTypes = [
      "Authentication bypass",
      "Authorization flaws", 
      "Input validation",
      "Rate limiting",
      "CORS configuration",
      "SSL/TLS security",
      "Information disclosure",
      "Injection attacks"
    ];

    const totalTests = endpoints.length * testTypes.length;
    let completedTests = 0;

    for (let i = 0; i < endpoints.length; i++) {
      const endpoint = endpoints[i];
      
      for (let j = 0; j < testTypes.length; j++) {
        const testType = testTypes[j];
        
        setScanProgress({
          current: completedTests + 1,
          total: totalTests,
          stage: `Testing ${endpoint.method} ${endpoint.url} - ${testType}`,
          percentage: ((completedTests + 1) / totalTests) * 100,
          testsCompleted: completedTests
        });
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Generate mock test results
        if (Math.random() > 0.7) { // 30% chance of finding an issue
          const severity = ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as any;
          const status = severity === 'critical' ? 'failed' : (severity === 'high' ? 'failed' : 'warning');
          
          setTestResults(prev => [...prev, {
            id: `${endpoint.id}-${j}`,
            endpoint: endpoint.url,
            method: endpoint.method,
            testType,
            severity,
            status,
            title: `${testType} vulnerability detected`,
            description: `The API endpoint ${endpoint.method} ${endpoint.url} is vulnerable to ${testType.toLowerCase()}.`,
            recommendation: `Implement proper ${testType.toLowerCase()} controls and validation.`,
            response: {
              status: 200,
              headers: { 'Content-Type': 'application/json' },
              body: '{"error": "Vulnerability detected"}'
            }
          }]);
        }
        
        completedTests++;
      }
    }
    
    setIsScanning(false);
  };

  const stopTest = () => {
    setIsScanning(false);
    setScanProgress({ current: 0, total: 0, stage: "", percentage: 0, testsCompleted: 0 });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'warning': return <Clock className="w-4 h-4 text-yellow-500" />;
      default: return <Eye className="w-4 h-4 text-gray-500" />;
    }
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
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link href="/vapt-tools/dashboard" className="text-gray-400 hover:text-white mr-4">
                <ArrowLeft className="w-6 h-6" />
              </Link>
              <Database className="w-8 h-8 text-purple-500 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-white">API Security Tester</h1>
                <p className="text-gray-400 text-sm">Comprehensive API security testing and validation</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-800 rounded-lg p-1">
          {[
            { id: 'endpoints', label: 'API Endpoints', icon: <Globe className="w-4 h-4" /> },
            { id: 'results', label: 'Test Results', icon: <Shield className="w-4 h-4" /> },
            { id: 'history', label: 'Test History', icon: <Clock className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              {tab.icon}
              <span className="ml-2">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Endpoints Tab */}
        {activeTab === 'endpoints' && (
          <div className="space-y-6">
            {/* Add Endpoint Form */}
            <div className="bg-gray-800 rounded-lg border border-gray-700">
              <div className="p-6 border-b border-gray-700">
                <h2 className="text-xl font-bold text-white mb-2">Add API Endpoint</h2>
                <p className="text-gray-400">Configure API endpoints for security testing</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Method</label>
                    <select
                      value={currentEndpoint.method}
                      onChange={(e) => setCurrentEndpoint({...currentEndpoint, method: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="GET">GET</option>
                      <option value="POST">POST</option>
                      <option value="PUT">PUT</option>
                      <option value="DELETE">DELETE</option>
                      <option value="PATCH">PATCH</option>
                    </select>
                  </div>
                  
                  <div className="lg:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2">URL</label>
                    <input
                      type="url"
                      value={currentEndpoint.url}
                      onChange={(e) => setCurrentEndpoint({...currentEndpoint, url: e.target.value})}
                      placeholder="https://api.example.com/endpoint"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
                
                {currentEndpoint.method !== 'GET' && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-300 mb-2">Request Body (JSON)</label>
                    <textarea
                      value={currentEndpoint.body || ''}
                      onChange={(e) => setCurrentEndpoint({...currentEndpoint, body: e.target.value})}
                      placeholder='{"key": "value"}'
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                )}
                
                <div className="flex items-center space-x-4">
                  <button
                    onClick={addEndpoint}
                    disabled={!currentEndpoint.url}
                    className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Add Endpoint
                  </button>
                </div>
              </div>
            </div>

            {/* Endpoints List */}
            <div className="bg-gray-800 rounded-lg border border-gray-700">
              <div className="p-6 border-b border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white">Configured Endpoints</h2>
                  <span className="text-gray-400">{endpoints.length} endpoints</span>
                </div>
              </div>
              
              <div className="p-6">
                {endpoints.length > 0 ? (
                  <div className="space-y-4">
                    {endpoints.map((endpoint) => (
                      <div key={endpoint.id} className="bg-gray-700 rounded-lg p-4 border border-gray-600">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              endpoint.method === 'GET' ? 'bg-green-600 text-white' :
                              endpoint.method === 'POST' ? 'bg-blue-600 text-white' :
                              endpoint.method === 'PUT' ? 'bg-yellow-600 text-white' :
                              endpoint.method === 'DELETE' ? 'bg-red-600 text-white' :
                              'bg-gray-600 text-white'
                            }`}>
                              {endpoint.method}
                            </span>
                            <span className="ml-3 text-white font-mono">{endpoint.url}</span>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-400 hover:text-blue-300 transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => removeEndpoint(endpoint.id)}
                              className="text-red-400 hover:text-red-300 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        {endpoint.auth?.type !== 'none' && (
                          <div className="mt-2 text-sm text-gray-400">
                            <Key className="w-4 h-4 inline mr-1" />
                            Authentication: {endpoint.auth?.type}
                          </div>
                        )}
                      </div>
                    ))}
                    
                    <div className="pt-4 border-t border-gray-600">
                      {!isScanning ? (
                        <button
                          onClick={startAPITest}
                          className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 flex items-center"
                        >
                          <Play className="w-5 h-5 mr-2" />
                          Start API Security Test
                        </button>
                      ) : (
                        <button
                          onClick={stopTest}
                          className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 flex items-center"
                        >
                          <Square className="w-5 h-5 mr-2" />
                          Stop Test
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Database className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">No API endpoints configured</p>
                    <p className="text-gray-500 text-sm">Add endpoints above to start testing</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Test Progress */}
        {isScanning && (
          <div className="bg-gray-800 rounded-lg border border-gray-700 mb-8">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">API Security Test Progress</h2>
                <div className="flex items-center space-x-4">
                  <span className="text-purple-400 font-semibold">{scanProgress.percentage.toFixed(0)}%</span>
                  <span className="text-gray-400">{scanProgress.testsCompleted} tests completed</span>
                </div>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
                <div 
                  className="bg-purple-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${scanProgress.percentage}%` }}
                ></div>
              </div>
              
              <div className="flex items-center text-gray-300">
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                <span>{scanProgress.stage}</span>
              </div>
              
              <div className="text-gray-400 text-sm mt-2">
                Test {scanProgress.current} of {scanProgress.total}
              </div>
            </div>
          </div>
        )}

        {/* Results Tab */}
        {activeTab === 'results' && testResults.length > 0 && (
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Test Results</h2>
                <span className="text-gray-400">{testResults.length} issues found</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {testResults.map((result) => (
                  <div key={result.id} className="bg-gray-700 rounded-lg p-4 border border-gray-600">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center">
                        {getStatusIcon(result.status)}
                        <div className={`ml-3 px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(result.severity)}`}>
                          {result.severity.toUpperCase()}
                        </div>
                        <span className="ml-3 text-gray-400 text-sm">{result.testType}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-white font-semibold mb-2">{result.title}</h3>
                    <p className="text-gray-300 mb-3">{result.description}</p>
                    
                    <div className="bg-gray-800 rounded p-3 mb-3">
                      <div className="text-gray-400 text-sm mb-1">Endpoint:</div>
                      <div className="text-blue-400 font-mono text-sm">{result.method} {result.endpoint}</div>
                    </div>
                    
                    <div className="bg-green-900/20 border border-green-700 rounded p-3">
                      <div className="text-green-400 text-sm mb-1">Recommendation:</div>
                      <div className="text-green-300 text-sm">{result.recommendation}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="bg-gray-800 rounded-lg border border-gray-700">
            <div className="p-6 border-b border-gray-700">
              <h2 className="text-xl font-bold text-white">Test History</h2>
            </div>
            
            <div className="p-6">
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No test history available</p>
                <p className="text-gray-500 text-sm">Complete API tests will appear here</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}