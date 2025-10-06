import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { baseUrl, endpoints = [], options = {} } = await request.json();

    if (!baseUrl) {
      return NextResponse.json(
        { error: "Base URL diperlukan" },
        { status: 400 }
      );
    }

    const scanId = `api-scan-${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const scanResults = await performAPIScan(baseUrl, endpoints, options);

    return NextResponse.json({
      scanId,
      reportId: `report_${scanId}`,
      status: 'completed',
      target: baseUrl,
      summary: scanResults.summary,
      endpoints: scanResults.endpoints,
      vulnerabilities: scanResults.vulnerabilities,
      authentication: scanResults.authentication,
      rateLimit: scanResults.rateLimit
    });

  } catch (error) {
    console.error('API scan error:', error);
    return NextResponse.json(
      { error: 'API scan failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

async function performAPIScan(baseUrl: string, endpoints: string[], options: any) {
  const { APISecurityScanner } = await import('@/lib/scanners/api-scanner');
  const scanner = new APISecurityScanner();
  
  return await scanner.scanTarget({
    baseUrl,
    endpoints: endpoints.length > 0 ? endpoints : ['/api/v1/users', '/api/v1/auth', '/api/v1/data'],
    authType: options.authType || 'none',
    authCredentials: options.authCredentials,
    testTypes: options.testTypes || ['injection', 'auth', 'idor'],
    maxDepth: options.maxDepth || 3,
    timeout: options.timeout || 10000
  });
}

export async function GET(request: NextRequest) {
  try {
    const apiScans = [
      {
        id: "api_1681701234567",
        target: "https://api.example.com",
        status: 'completed',
        findings: {
          endpoints: 15,
          vulnerabilities: {
            critical: 0,
            high: 1,
            medium: 3,
            low: 2,
            info: 1
          }
        },
        startedAt: "2025-04-16T09:30:45Z",
        completedAt: "2025-04-16T09:35:12Z",
      }
    ];
    
    return NextResponse.json({
      success: true,
      scans: apiScans,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal mendapatkan daftar API scans" },
      { status: 500 }
    );
  }
}
