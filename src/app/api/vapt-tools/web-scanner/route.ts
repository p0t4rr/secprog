import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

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
    const scanId = `web-scan-${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Perform web vulnerability scan using real scanner
    const scanResults = await performWebScan(target, options);

    console.log(`Web vulnerability scan completed for: ${target}`);

    return NextResponse.json({
      scanId,
      reportId: `report_${scanId}`,
      status: 'completed',
      target: target,
      summary: {
        totalPages: scanResults.summary.totalPages,
        totalRequests: scanResults.summary.totalRequests,
        vulnerabilities: scanResults.summary.vulnerabilities
      },
      vulnerabilities: scanResults.vulnerabilities,
      crawledUrls: scanResults.crawledUrls,
      technologies: scanResults.technologies,
      forms: scanResults.forms,
      cookies: scanResults.cookies
    });

  } catch (error) {
    console.error('Web vulnerability scan error:', error);
    return NextResponse.json(
      { error: 'Web vulnerability scan failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

// Web vulnerability scan function
async function performWebScan(target: string, options: any) {
  const { WebVulnerabilityScanner } = await import('@/lib/scanners/web-scanner');
  const scanner = new WebVulnerabilityScanner();
  
  console.log(`Starting web vulnerability scan for: ${target}`);
  const scanResults = await scanner.scanTarget(target, {
    scanType: options.scanType || 'quick',
    includeAjaxSpider: options.includeAjaxSpider || false,
    authRequired: options.authRequired || false,
    authUsername: options.authUsername,
    authPassword: options.authPassword,
    maxDepth: options.maxDepth || 3,
    maxPages: options.maxPages || 50,
    timeout: options.timeout || 10000
  });
  
  console.log(`Web vulnerability scan completed. Found ${scanResults.vulnerabilities.length} vulnerabilities`);
  return scanResults;
}

export async function GET(request: NextRequest) {
  try {
    // Return web scan history
    const webScans = [
      {
        id: "webscan_1681701234567",
        target: "https://example.com",
        status: 'completed',
        findings: {
          vulnerabilities: {
            critical: 0,
            high: 2,
            medium: 5,
            low: 8,
            info: 3
          },
          pages: 25,
          forms: 3
        },
        startedAt: "2025-04-16T09:30:45Z",
        completedAt: "2025-04-16T09:35:12Z",
      },
      {
        id: "webscan_1681712345678",
        target: "https://test.example.com",
        status: 'completed',
        findings: {
          vulnerabilities: {
            critical: 1,
            high: 3,
            medium: 7,
            low: 12,
            info: 5
          },
          pages: 45,
          forms: 8
        },
        startedAt: "2025-04-16T14:15:23Z",
        completedAt: "2025-04-16T14:22:56Z",
      }
    ];
    
    return NextResponse.json({
      success: true,
      scans: webScans,
    });
  } catch (error) {
    console.error("Error mendapatkan daftar web scans:", error);
    return NextResponse.json(
      { error: "Gagal mendapatkan daftar web scans" },
      { status: 500 }
    );
  }
}
