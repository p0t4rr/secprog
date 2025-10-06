import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { target, options = {} } = await request.json();

    if (!target) {
      return NextResponse.json(
        { error: "Target URL diperlukan" },
        { status: 400 }
      );
    }

    // Validate URL format
    try {
      new URL(target);
    } catch (error) {
      return NextResponse.json(
        { error: "Format URL tidak valid" },
        { status: 400 }
      );
    }

    // Generate scan ID
    const scanId = `ssl-scan-${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Perform SSL/TLS analysis using real scanner
    const scanResults = await performSSLAnalysis(target, options);

    console.log(`SSL analysis completed for: ${target}`);

    return NextResponse.json({
      scanId,
      reportId: `report_${scanId}`,
      status: 'completed',
      target: target,
      summary: {
        grade: scanResults.grade,
        isSecure: scanResults.isSecure,
        vulnerabilities: scanResults.vulnerabilities.length
      },
      certificate: scanResults.certificate,
      supportedProtocols: scanResults.supportedProtocols,
      supportedCiphers: scanResults.supportedCiphers,
      vulnerabilities: scanResults.vulnerabilities,
      configuration: scanResults.configuration,
      trustChain: scanResults.trustChain
    });

  } catch (error) {
    console.error('SSL analysis error:', error);
    return NextResponse.json(
      { error: 'SSL analysis failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

// SSL/TLS analysis function
async function performSSLAnalysis(target: string, options: any) {
  const { SSLAnalyzer } = await import('@/lib/scanners/ssl-analyzer');
  const analyzer = new SSLAnalyzer();
  
  console.log(`Starting SSL analysis for: ${target}`);
  const analysisResults = await analyzer.analyzeTarget(target, {
    checkCertificate: true,
    checkProtocols: true,
    checkCiphers: true,
    checkVulnerabilities: true,
    timeout: options.timeout || 10000
  });
  
  console.log(`SSL analysis completed. Grade: ${analysisResults.grade}`);
  return analysisResults;
}

export async function GET(request: NextRequest) {
  try {
    // Return SSL analysis history
    const sslScans = [
      {
        id: "ssl_1681701234567",
        target: "https://example.com",
        status: 'completed',
        grade: 'A',
        findings: {
          certificate: 'Valid',
          protocols: 'TLS 1.2, TLS 1.3',
          vulnerabilities: 0,
          warnings: 2
        },
        startedAt: "2025-04-16T09:30:45Z",
        completedAt: "2025-04-16T09:31:12Z",
      },
      {
        id: "ssl_1681712345678",
        target: "https://test.example.com",
        status: 'completed',
        grade: 'B',
        findings: {
          certificate: 'Valid',
          protocols: 'TLS 1.0, TLS 1.1, TLS 1.2',
          vulnerabilities: 2,
          warnings: 5
        },
        startedAt: "2025-04-16T14:15:23Z",
        completedAt: "2025-04-16T14:16:45Z",
      }
    ];
    
    return NextResponse.json({
      success: true,
      scans: sslScans,
    });
  } catch (error) {
    console.error("Error mendapatkan daftar SSL scans:", error);
    return NextResponse.json(
      { error: "Gagal mendapatkan daftar SSL scans" },
      { status: 500 }
    );
  }
}
