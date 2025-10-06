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
  Shield, 
  Play, 
  Square,
  ArrowLeft,
  Settings,
  Download,
  RefreshCw,
  Lock,
  AlertTriangle,
  CheckCircle,
  Eye,
  Key,
  Award,
  Calendar,
  Globe
} from 'lucide-react';
import Link from 'next/link';

interface SSLResult {
  scanId: string;
  target: string;
  status: 'completed' | 'running' | 'failed';
  summary: {
    grade: string;
    isSecure: boolean;
    vulnerabilities: number;
  };
  certificate: {
    subject: string;
    issuer: string;
    validFrom: string;
    validTo: string;
    serialNumber: string;
    signatureAlgorithm: string;
    keySize: number;
    isExpired: boolean;
    daysUntilExpiry: number;
  };
  supportedProtocols: string[];
  supportedCiphers: string[];
  vulnerabilities: Array<{
    name: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    recommendation: string;
  }>;
  configuration: {
    hsts: boolean;
    ocspStapling: boolean;
    certificateTransparency: boolean;
  };
  trustChain: Array<{
    subject: string;
    issuer: string;
    validFrom: string;
    validTo: string;
  }>;
}

export default function SSLAnalyzer() {
  const [target, setTarget] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<SSLResult | null>(null);
  const [error, setError] = useState('');

  const startAnalysis = async () => {
    if (!target) {
      setError('Please enter a target URL');
      return;
    }

    setIsAnalyzing(true);
    setProgress(0);
    setResult(null);
    setError('');

    try {
      // Validate URL
      new URL(target);

      const response = await fetch('/api/vapt-tools/ssl-analyzer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          target,
          options: {
            checkCertificate: true,
            checkProtocols: true,
            checkCiphers: true,
            checkVulnerabilities: true,
            timeout: 10000
          }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to start SSL analysis');
      }

      const analysisResult = await response.json();
      
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            setIsAnalyzing(false);
            setResult(analysisResult);
            return 100;
          }
          return prev + Math.random() * 20;
        });
      }, 400);

    } catch (error) {
      console.error('SSL analysis failed:', error);
      setIsAnalyzing(false);
      setError(error instanceof Error ? error.message : 'SSL analysis failed');
    }
  };

  const stopAnalysis = () => {
    setIsAnalyzing(false);
    setProgress(0);
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': case 'A': return 'bg-green-100 text-green-800';
      case 'B': return 'bg-yellow-100 text-yellow-800';
      case 'C': return 'bg-orange-100 text-orange-800';
      case 'D': case 'F': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const downloadReport = () => {
    if (!result) return;
    
    const reportData = {
      target: result.target,
      analysisDate: new Date().toISOString(),
      summary: result.summary,
      certificate: result.certificate,
      vulnerabilities: result.vulnerabilities
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ssl-analysis-${result.target.replace(/[^a-zA-Z0-9]/g, '-')}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 p-4">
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
                <Lock className="h-8 w-8 text-green-600" />
                <h1 className="text-3xl font-bold text-gray-900">SSL/TLS Analyzer</h1>
              </div>
            </div>
          </div>
          <p className="text-gray-600">
            Advanced SSL certificate and TLS configuration security analysis
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Analysis Configuration */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>SSL Analysis</span>
                </CardTitle>
                <CardDescription>
                  Analyze SSL/TLS configuration and certificate
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="target">Target URL</Label>
                  <Input
                    id="target"
                    type="url"
                    placeholder="https://example.com"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    disabled={isAnalyzing}
                  />
                </div>

                {error && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="flex space-x-2">
                  {!isAnalyzing ? (
                    <Button onClick={startAnalysis} className="flex-1">
                      <Play className="h-4 w-4 mr-2" />
                      Start Analysis
                    </Button>
                  ) : (
                    <Button onClick={stopAnalysis} variant="destructive" className="flex-1">
                      <Square className="h-4 w-4 mr-2" />
                      Stop Analysis
                    </Button>
                  )}
                </div>

                {isAnalyzing && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} />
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
                  <TabsTrigger value="certificate">Certificate</TabsTrigger>
                  <TabsTrigger value="configuration">Configuration</TabsTrigger>
                  <TabsTrigger value="vulnerabilities">Vulnerabilities</TabsTrigger>
                </TabsList>

                <TabsContent value="summary">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>SSL/TLS Summary</CardTitle>
                        <Button onClick={downloadReport} size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download Report
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <Badge className={getGradeColor(result.summary.grade)} size="lg">
                            {result.summary.grade}
                          </Badge>
                          <div className="text-sm text-gray-600 mt-2">SSL Grade</div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-gray-900">
                            {result.summary.isSecure ? (
                              <CheckCircle className="h-8 w-8 text-green-600 mx-auto" />
                            ) : (
                              <AlertTriangle className="h-8 w-8 text-red-600 mx-auto" />
                            )}
                          </div>
                          <div className="text-sm text-gray-600 mt-2">
                            {result.summary.isSecure ? 'Secure' : 'Insecure'}
                          </div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-red-600">
                            {result.summary.vulnerabilities}
                          </div>
                          <div className="text-sm text-gray-600 mt-2">Vulnerabilities</div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold mb-2">Supported Protocols</h3>
                          <div className="flex flex-wrap gap-2">
                            {result.supportedProtocols.map((protocol, index) => (
                              <Badge key={index} variant="outline">{protocol}</Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold mb-2">Configuration Status</h3>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span>HSTS Enabled</span>
                              {result.configuration.hsts ? (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              ) : (
                                <AlertTriangle className="h-5 w-5 text-red-600" />
                              )}
                            </div>
                            <div className="flex items-center justify-between">
                              <span>OCSP Stapling</span>
                              {result.configuration.ocspStapling ? (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              ) : (
                                <AlertTriangle className="h-5 w-5 text-red-600" />
                              )}
                            </div>
                            <div className="flex items-center justify-between">
                              <span>Certificate Transparency</span>
                              {result.configuration.certificateTransparency ? (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              ) : (
                                <AlertTriangle className="h-5 w-5 text-red-600" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="certificate">
                  <Card>
                    <CardHeader>
                      <CardTitle>Certificate Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label>Subject</Label>
                            <p className="text-sm text-gray-600">{result.certificate.subject}</p>
                          </div>
                          <div>
                            <Label>Issuer</Label>
                            <p className="text-sm text-gray-600">{result.certificate.issuer}</p>
                          </div>
                          <div>
                            <Label>Valid From</Label>
                            <p className="text-sm text-gray-600">{new Date(result.certificate.validFrom).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <Label>Valid To</Label>
                            <p className="text-sm text-gray-600">{new Date(result.certificate.validTo).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <Label>Serial Number</Label>
                            <p className="text-sm text-gray-600 font-mono">{result.certificate.serialNumber}</p>
                          </div>
                          <div>
                            <Label>Key Size</Label>
                            <p className="text-sm text-gray-600">{result.certificate.keySize} bits</p>
                          </div>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Calendar className="h-5 w-5" />
                            <span className="font-semibold">Certificate Status</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            {result.certificate.isExpired ? (
                              <>
                                <AlertTriangle className="h-5 w-5 text-red-600" />
                                <span className="text-red-600">Certificate Expired</span>
                              </>
                            ) : (
                              <>
                                <CheckCircle className="h-5 w-5 text-green-600" />
                                <span className="text-green-600">
                                  Valid ({result.certificate.daysUntilExpiry} days remaining)
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="configuration">
                  <Card>
                    <CardHeader>
                      <CardTitle>TLS Configuration</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold mb-2">Supported Cipher Suites</h3>
                          <div className="max-h-40 overflow-y-auto">
                            {result.supportedCiphers.map((cipher, index) => (
                              <div key={index} className="text-sm text-gray-600 py-1 font-mono">{cipher}</div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold mb-2">Trust Chain</h3>
                          <div className="space-y-2">
                            {result.trustChain.map((cert, index) => (
                              <div key={index} className="p-3 bg-gray-50 rounded">
                                <div className="text-sm font-medium">{cert.subject}</div>
                                <div className="text-xs text-gray-500">Issued by: {cert.issuer}</div>
                                <div className="text-xs text-gray-500">
                                  Valid: {new Date(cert.validFrom).toLocaleDateString()} - {new Date(cert.validTo).toLocaleDateString()}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="vulnerabilities">
                  <Card>
                    <CardHeader>
                      <CardTitle>Security Issues</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {result.vulnerabilities.length > 0 ? (
                        <div className="space-y-4">
                          {result.vulnerabilities.map((vuln, index) => (
                            <div key={index} className="border rounded-lg p-4">
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="font-semibold">{vuln.name}</h3>
                                <Badge className={getSeverityColor(vuln.severity)}>
                                  {vuln.severity.toUpperCase()}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{vuln.description}</p>
                              <div className="mt-3 p-3 bg-blue-50 rounded">
                                <strong className="text-sm">Recommendation:</strong>
                                <p className="text-sm mt-1">{vuln.recommendation}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Shield className="h-12 w-12 text-green-500 mx-auto mb-4" />
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Security Issues Found</h3>
                          <p className="text-gray-600">Your SSL/TLS configuration appears to be secure.</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <Eye className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Analysis Results</h3>
                    <p className="text-gray-600">Start an SSL analysis to see certificate and configuration details</p>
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
