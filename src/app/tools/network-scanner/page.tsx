'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Play, 
  Square, 
  Download, 
  Settings, 
  Network, 
  CheckCircle,
  Clock,
  Globe,
  Shield,
  Server,
  Eye,
  AlertTriangle,
  ArrowLeft,
  Wifi
} from 'lucide-react';
import Link from 'next/link';

interface PortResult {
  port: number;
  protocol: 'tcp' | 'udp';
  state: 'open' | 'closed' | 'filtered';
  service: string;
  version: string;
  banner: string;
}

interface NetworkScanResult {
  scanId: string;
  target: string;
  status: 'completed' | 'running' | 'failed';
  summary: {
    totalPorts: number;
    openPorts: number;
    closedPorts: number;
    filteredPorts: number;
    hostsUp: number;
    hostsDown: number;
  };
  ports: PortResult[];
  hostInfo: {
    ip: string;
    hostname: string;
    os: string;
    uptime: string;
    lastSeen: string;
  };
  services: Array<{
    port: number;
    service: string;
    version: string;
    vulnerabilities: string[];
  }>;
}

export default function NetworkScanner() {
  const [target, setTarget] = useState('');
  const [scanType, setScanType] = useState('quick');
  const [portRange, setPortRange] = useState('1-1000');
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<NetworkScanResult | null>(null);
  const [error, setError] = useState('');

  const startScan = async () => {
    if (!target) {
      setError('Please enter a target IP or hostname');
      return;
    }

    setIsScanning(true);
    setProgress(0);
    setResult(null);
    setError('');

    try {
      const response = await fetch('/api/vapt-tools/network-scanner', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          target,
          options: {
            scanType,
            portRange,
            detectOS: true,
            detectServices: true,
            timeout: 10000
          }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to start network scan');
      }

      const scanResult = await response.json();
      
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            setIsScanning(false);
            setResult(scanResult);
            return 100;
          }
          return prev + Math.random() * 12;
        });
      }, 600);

    } catch (error) {
      console.error('Network scan failed:', error);
      setIsScanning(false);
      setError(error instanceof Error ? error.message : 'Network scan failed');
    }
  };

  const stopScan = () => {
    setIsScanning(false);
    setProgress(0);
  };

  const getStateColor = (state: string) => {
    switch (state) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-red-100 text-red-800';
      case 'filtered': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const downloadReport = () => {
    if (!result) return;
    
    const reportData = {
      target: result.target,
      scanDate: new Date().toISOString(),
      summary: result.summary,
      ports: result.ports,
      hostInfo: result.hostInfo,
      services: result.services
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `network-scan-${result.target.replace(/[^a-zA-Z0-9]/g, '-')}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Link href="/tools">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Tools
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <Network className="h-8 w-8 text-purple-600" />
                <h1 className="text-3xl font-bold text-gray-900">Network Scanner</h1>
              </div>
            </div>
          </div>
          <p className="text-gray-600">
            Advanced port scanning and network discovery with service detection
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Scan Configuration */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>Scan Configuration</span>
                </CardTitle>
                <CardDescription>
                  Configure your network scan parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="target">Target IP/Hostname</Label>
                  <Input
                    id="target"
                    type="text"
                    placeholder="192.168.1.1 or example.com"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    disabled={isScanning}
                  />
                </div>

                <div>
                  <Label htmlFor="scanType">Scan Type</Label>
                  <select
                    id="scanType"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    value={scanType}
                    onChange={(e) => setScanType(e.target.value)}
                    disabled={isScanning}
                  >
                    <option value="quick">Quick Scan (Top 1000 ports)</option>
                    <option value="full">Full Scan (All 65535 ports)</option>
                    <option value="custom">Custom Port Range</option>
                  </select>
                </div>

                {scanType === 'custom' && (
                  <div>
                    <Label htmlFor="portRange">Port Range</Label>
                    <Input
                      id="portRange"
                      type="text"
                      placeholder="1-1000 or 80,443,8080"
                      value={portRange}
                      onChange={(e) => setPortRange(e.target.value)}
                      disabled={isScanning}
                    />
                  </div>
                )}

                {error && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="flex space-x-2">
                  {!isScanning ? (
                    <Button onClick={startScan} className="flex-1">
                      <Play className="h-4 w-4 mr-2" />
                      Start Scan
                    </Button>
                  ) : (
                    <Button onClick={stopScan} variant="destructive" className="flex-1">
                      <Square className="h-4 w-4 mr-2" />
                      Stop Scan
                    </Button>
                  )}
                </div>

                {isScanning && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} />
                    <p className="text-sm text-gray-500">Scanning ports...</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            {result ? (
              <Tabs defaultValue="summary" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="summary">Summary</TabsTrigger>
                  <TabsTrigger value="ports">Open Ports</TabsTrigger>
                  <TabsTrigger value="services">Services</TabsTrigger>
                  <TabsTrigger value="host">Host Info</TabsTrigger>
                </TabsList>

                <TabsContent value="summary">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>Scan Summary</CardTitle>
                        <Button onClick={downloadReport} size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download Report
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-gray-900">{result.summary.totalPorts}</div>
                          <div className="text-sm text-gray-600">Total Ports</div>
                        </div>
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">{result.summary.openPorts}</div>
                          <div className="text-sm text-gray-600">Open Ports</div>
                        </div>
                        <div className="text-center p-4 bg-red-50 rounded-lg">
                          <div className="text-2xl font-bold text-red-600">{result.summary.closedPorts}</div>
                          <div className="text-sm text-gray-600">Closed Ports</div>
                        </div>
                        <div className="text-center p-4 bg-yellow-50 rounded-lg">
                          <div className="text-2xl font-bold text-yellow-600">{result.summary.filteredPorts}</div>
                          <div className="text-sm text-gray-600">Filtered Ports</div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold mb-2">Host Status</h3>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                              <span>Hosts Up: {result.summary.hostsUp}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                              <span>Hosts Down: {result.summary.hostsDown}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="ports">
                  <Card>
                    <CardHeader>
                      <CardTitle>Open Ports</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {result.ports.filter(port => port.state === 'open').length > 0 ? (
                        <div className="space-y-2">
                          {result.ports.filter(port => port.state === 'open').map((port, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-4">
                                <Badge className={getStateColor(port.state)}>
                                  {port.port}/{port.protocol}
                                </Badge>
                                <div>
                                  <div className="font-medium">{port.service}</div>
                                  {port.version && (
                                    <div className="text-sm text-gray-600">{port.version}</div>
                                  )}
                                </div>
                              </div>
                              <Badge variant="outline">{port.state.toUpperCase()}</Badge>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Shield className="h-12 w-12 text-green-500 mx-auto mb-4" />
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Open Ports Found</h3>
                          <p className="text-gray-600">The target appears to have no open ports or is behind a firewall.</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="services">
                  <Card>
                    <CardHeader>
                      <CardTitle>Detected Services</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {result.services.length > 0 ? (
                        <div className="space-y-4">
                          {result.services.map((service, index) => (
                            <div key={index} className="border rounded-lg p-4">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h3 className="font-semibold">{service.service}</h3>
                                  <p className="text-sm text-gray-600">Port {service.port}</p>
                                </div>
                                <Badge variant="outline">{service.version}</Badge>
                              </div>
                              {service.vulnerabilities.length > 0 && (
                                <div className="mt-3">
                                  <h4 className="text-sm font-medium text-red-600 mb-2">Potential Vulnerabilities:</h4>
                                  <ul className="text-sm text-gray-600 space-y-1">
                                    {service.vulnerabilities.map((vuln, vIndex) => (
                                      <li key={vIndex} className="flex items-center space-x-2">
                                        <AlertTriangle className="h-4 w-4 text-red-500" />
                                        <span>{vuln}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Server className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Services Detected</h3>
                          <p className="text-gray-600">Unable to identify specific services running on open ports.</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="host">
                  <Card>
                    <CardHeader>
                      <CardTitle>Host Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label>IP Address</Label>
                            <p className="text-sm text-gray-600 font-mono">{result.hostInfo.ip}</p>
                          </div>
                          <div>
                            <Label>Hostname</Label>
                            <p className="text-sm text-gray-600">{result.hostInfo.hostname || 'Unknown'}</p>
                          </div>
                          <div>
                            <Label>Operating System</Label>
                            <p className="text-sm text-gray-600">{result.hostInfo.os || 'Unknown'}</p>
                          </div>
                          <div>
                            <Label>Uptime</Label>
                            <p className="text-sm text-gray-600">{result.hostInfo.uptime || 'Unknown'}</p>
                          </div>
                        </div>

                        <div className="p-4 bg-blue-50 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Wifi className="h-5 w-5 text-blue-600" />
                            <span className="font-semibold">Network Status</span>
                          </div>
                          <p className="text-sm text-gray-600">
                            Last seen: {result.hostInfo.lastSeen || 'Just now'}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <Eye className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Scan Results</h3>
                    <p className="text-gray-600">Start a network scan to discover open ports and services</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
