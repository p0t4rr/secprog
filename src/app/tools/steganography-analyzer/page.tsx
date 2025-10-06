"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Shield, 
  Play, 
  Square,
  ArrowLeft,
  Settings,
  Download,
  RefreshCw,
  Eye,
  Image,
  FileText,
  AlertTriangle,
  CheckCircle,
  Info,
  Upload
} from "lucide-react";

interface SteganographyResult {
  filename: string;
  fileSize: number;
  imageType: string;
  dimensions: {
    width: number;
    height: number;
  };
  analysis: {
    hasHiddenData: boolean;
    confidence: number;
    techniques: string[];
    extractedData?: {
      type: 'text' | 'file';
      content: string;
      size: number;
    };
  };
  metadata: {
    [key: string]: string;
  };
  bitPlanes: {
    plane: number;
    entropy: number;
    suspicious: boolean;
  }[];
  histogram: {
    red: number[];
    green: number[];
    blue: number[];
  };
}

interface ScanProgress {
  current: number;
  total: number;
  stage: string;
  percentage: number;
}

export default function SteganographyAnalyzer() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState<ScanProgress>({
    current: 0,
    total: 0,
    stage: "",
    percentage: 0
  });
  const [stegoResult, setStegoResult] = useState<SteganographyResult | null>(null);
  const [analysisOptions, setAnalysisOptions] = useState({
    checkLSB: true,
    checkDCT: true,
    checkMetadata: true,
    checkBitPlanes: true,
    extractData: true
  });

  useEffect(() => {
    const session = localStorage.getItem("vapt_session");
    if (!session) {
      router.push("/vapt-tools/login");
      return;
    }
    setIsAuthenticated(true);
  }, [router]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (PNG, JPG, BMP, etc.)');
        return;
      }
      setSelectedFile(file);
      setStegoResult(null);
    }
  };

  const startSteganographyAnalysis = async () => {
    if (!selectedFile) return;
    
    setIsScanning(true);
    setStegoResult(null);
    
    try {
      // Get auth token
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication required');
      }

      // Simulate scan progress
      const stages = [
        'Loading image file...',
        'Analyzing metadata...',
        'Checking LSB steganography...',
        'Analyzing bit planes...',
        'Performing DCT analysis...',
        'Extracting hidden data...',
        'Generating report...'
      ];

      for (let i = 0; i < stages.length; i++) {
        setScanProgress({
          current: i + 1,
          total: stages.length,
          stage: stages[i],
          percentage: Math.round(((i + 1) / stages.length) * 100)
        });
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      // Prepare form data
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('options', JSON.stringify(analysisOptions));

      // Call steganography analyzer API
      const response = await fetch('/api/vapt-tools/steganography-analyzer', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Steganography analysis failed');
      }

      const data = await response.json();
      
      // Transform API response to frontend format
      const transformedResults: SteganographyResult = {
        filename: selectedFile.name,
        fileSize: selectedFile.size,
        imageType: selectedFile.type,
        dimensions: data.dimensions,
        analysis: data.analysis,
        metadata: data.metadata,
        bitPlanes: data.bitPlanes,
        histogram: data.histogram
      };

      setStegoResult(transformedResults);
      
    } catch (error) {
      console.error('Steganography analysis error:', error);
      alert(error instanceof Error ? error.message : 'Analysis failed');
    } finally {
      setIsScanning(false);
      setScanProgress({ current: 0, total: 0, stage: "", percentage: 0 });
    }
  };

  const stopScan = () => {
    setIsScanning(false);
    setScanProgress({ current: 0, total: 0, stage: "", percentage: 0 });
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-red-400';
    if (confidence >= 60) return 'text-yellow-400';
    if (confidence >= 40) return 'text-blue-400';
    return 'text-green-400';
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link 
                href="/vapt-tools" 
                className="flex items-center text-gray-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to VAPT Tools
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-400">
                <Shield className="w-4 h-4 mr-1" />
                Steganography Analyzer
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tool Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="bg-purple-600 p-3 rounded-lg mr-4">
              <Image className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Steganography Analyzer</h1>
              <p className="text-gray-400">Detect and extract hidden data from images</p>
            </div>
          </div>
        </div>

        {/* File Upload Section */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 mb-8">
          <div className="p-6 border-b border-gray-700">
            <h2 className="text-xl font-bold text-white flex items-center">
              <Upload className="w-5 h-5 mr-2" />
              Upload Image File
            </h2>
          </div>
          
          <div className="p-6">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select Image File
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-600 file:text-white hover:file:bg-blue-700 file:cursor-pointer cursor-pointer"
                disabled={isScanning}
              />
              <p className="text-xs text-gray-500 mt-1">
                Supported formats: PNG, JPG, JPEG, BMP, GIF (Max: 10MB)
              </p>
            </div>

            {selectedFile && (
              <div className="bg-gray-700 rounded-lg p-4 mb-6">
                <h3 className="text-white font-medium mb-2">Selected File:</h3>
                <div className="text-sm text-gray-300">
                  <div><strong>Name:</strong> {selectedFile.name}</div>
                  <div><strong>Size:</strong> {formatFileSize(selectedFile.size)}</div>
                  <div><strong>Type:</strong> {selectedFile.type}</div>
                </div>
              </div>
            )}

            {/* Analysis Options */}
            <div className="mb-6">
              <h3 className="text-white font-medium mb-3">Analysis Options</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={analysisOptions.checkLSB}
                    onChange={(e) => setAnalysisOptions({...analysisOptions, checkLSB: e.target.checked})}
                    className="rounded border-gray-600 text-blue-600 focus:ring-blue-500"
                    disabled={isScanning}
                  />
                  <span className="ml-2 text-sm text-gray-300">LSB Analysis</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={analysisOptions.checkDCT}
                    onChange={(e) => setAnalysisOptions({...analysisOptions, checkDCT: e.target.checked})}
                    className="rounded border-gray-600 text-blue-600 focus:ring-blue-500"
                    disabled={isScanning}
                  />
                  <span className="ml-2 text-sm text-gray-300">DCT Analysis</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={analysisOptions.checkMetadata}
                    onChange={(e) => setAnalysisOptions({...analysisOptions, checkMetadata: e.target.checked})}
                    className="rounded border-gray-600 text-blue-600 focus:ring-blue-500"
                    disabled={isScanning}
                  />
                  <span className="ml-2 text-sm text-gray-300">Metadata Check</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={analysisOptions.checkBitPlanes}
                    onChange={(e) => setAnalysisOptions({...analysisOptions, checkBitPlanes: e.target.checked})}
                    className="rounded border-gray-600 text-blue-600 focus:ring-blue-500"
                    disabled={isScanning}
                  />
                  <span className="ml-2 text-sm text-gray-300">Bit Plane Analysis</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={analysisOptions.extractData}
                    onChange={(e) => setAnalysisOptions({...analysisOptions, extractData: e.target.checked})}
                    className="rounded border-gray-600 text-blue-600 focus:ring-blue-500"
                    disabled={isScanning}
                  />
                  <span className="ml-2 text-sm text-gray-300">Extract Data</span>
                </label>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex space-x-4">
              <button
                onClick={startSteganographyAnalysis}
                disabled={!selectedFile || isScanning}
                className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Start Analysis
                  </>
                )}
              </button>
              
              {isScanning && (
                <button
                  onClick={stopScan}
                  className="flex items-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Square className="w-4 h-4 mr-2" />
                  Stop
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Progress */}
        {isScanning && (
          <div className="bg-gray-800 rounded-lg border border-gray-700 mb-8">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Analysis Progress</h2>
                <span className="text-blue-400 font-medium">{scanProgress.percentage}%</span>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
                <div 
                  className="bg-blue-600 h-3 rounded-full transition-all duration-300" 
                  style={{ width: `${scanProgress.percentage}%` }}
                ></div>
              </div>
              
              <div className="text-gray-300">
                <div className="flex items-center justify-between text-sm">
                  <span>{scanProgress.stage}</span>
                  <span>{scanProgress.current} of {scanProgress.total}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {stegoResult && (
          <div className="space-y-8">
            {/* Summary */}
            <div className="bg-gray-800 rounded-lg border border-gray-700">
              <div className="p-6 border-b border-gray-700">
                <h2 className="text-xl font-bold text-white flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  Analysis Summary
                </h2>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-gray-400 text-sm mb-1">File</div>
                    <div className="text-white font-medium">{stegoResult.filename}</div>
                    <div className="text-gray-400 text-xs">{formatFileSize(stegoResult.fileSize)}</div>
                  </div>
                  
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-gray-400 text-sm mb-1">Dimensions</div>
                    <div className="text-white font-medium">
                      {stegoResult.dimensions.width} × {stegoResult.dimensions.height}
                    </div>
                    <div className="text-gray-400 text-xs">{stegoResult.imageType}</div>
                  </div>
                  
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-gray-400 text-sm mb-1">Hidden Data</div>
                    <div className={`font-medium ${stegoResult.analysis.hasHiddenData ? 'text-red-400' : 'text-green-400'}`}>
                      {stegoResult.analysis.hasHiddenData ? 'Detected' : 'Not Found'}
                    </div>
                    <div className="text-gray-400 text-xs">
                      Confidence: {stegoResult.analysis.confidence}%
                    </div>
                  </div>
                  
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-gray-400 text-sm mb-1">Techniques</div>
                    <div className="text-white font-medium">
                      {stegoResult.analysis.techniques.length}
                    </div>
                    <div className="text-gray-400 text-xs">Methods detected</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Extracted Data */}
            {stegoResult.analysis.extractedData && (
              <div className="bg-gray-800 rounded-lg border border-gray-700">
                <div className="p-6 border-b border-gray-700">
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    Extracted Data
                  </h2>
                </div>
                
                <div className="p-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-white font-medium">
                        Type: {stegoResult.analysis.extractedData.type.toUpperCase()}
                      </div>
                      <div className="text-gray-400 text-sm">
                        Size: {formatFileSize(stegoResult.analysis.extractedData.size)}
                      </div>
                    </div>
                    <div className="bg-gray-900 rounded p-3 font-mono text-sm text-green-400 max-h-40 overflow-y-auto">
                      {stegoResult.analysis.extractedData.content}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bit Plane Analysis */}
            {stegoResult.bitPlanes.length > 0 && (
              <div className="bg-gray-800 rounded-lg border border-gray-700">
                <div className="p-6 border-b border-gray-700">
                  <h2 className="text-xl font-bold text-white">Bit Plane Analysis</h2>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {stegoResult.bitPlanes.map((plane, index) => (
                      <div key={index} className={`bg-gray-700 rounded-lg p-4 ${plane.suspicious ? 'border border-red-500' : ''}`}>
                        <div className="text-white font-medium mb-2">Plane {plane.plane}</div>
                        <div className="text-sm text-gray-300">
                          <div>Entropy: {plane.entropy.toFixed(3)}</div>
                          <div className={`mt-1 ${plane.suspicious ? 'text-red-400' : 'text-green-400'}`}>
                            {plane.suspicious ? 'Suspicious' : 'Normal'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Metadata */}
            {Object.keys(stegoResult.metadata).length > 0 && (
              <div className="bg-gray-800 rounded-lg border border-gray-700">
                <div className="p-6 border-b border-gray-700">
                  <h2 className="text-xl font-bold text-white">Image Metadata</h2>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(stegoResult.metadata).map(([key, value]) => (
                      <div key={key} className="bg-gray-700 rounded p-3">
                        <div className="text-gray-400 text-sm">{key}</div>
                        <div className="text-white text-sm font-mono">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
