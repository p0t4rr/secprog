import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { target, options = {} } = await request.json();

    if (!target) {
      return NextResponse.json(
        { error: "Target domain diperlukan" },
        { status: 400 }
      );
    }

    const scanId = `whois-scan-${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const scanResults = await performWhoisScan(target, options);

    return NextResponse.json({
      scanId,
      reportId: `report_${scanId}`,
      status: 'completed',
      target: target,
      record: scanResults.record,
      insights: scanResults.insights,
      vulnerabilities: scanResults.vulnerabilities,
      relatedDomains: scanResults.relatedDomains
    });

  } catch (error) {
    console.error('WHOIS scan error:', error);
    return NextResponse.json(
      { error: 'WHOIS scan failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

async function performWhoisScan(target: string, options: any) {
  const { WhoisScanner } = await import('@/lib/scanners/whois-scanner');
  const scanner = new WhoisScanner();
  
  return await scanner.scanTarget(target, {
    checkExpiration: options.checkExpiration !== false,
    checkPrivacy: options.checkPrivacy !== false,
    checkRegistrar: options.checkRegistrar !== false,
    checkContacts: options.checkContacts !== false,
    daysBeforeExpirationWarning: options.daysBeforeExpirationWarning || 30
  });
}

export async function GET(request: NextRequest) {
  try {
    const whoisScans = [
      {
        id: "whois_1681701234567",
        target: "example.com",
        status: 'completed',
        findings: {
          registrar: "Example Registrar",
          expirationDate: "2025-12-31",
          daysUntilExpiration: 245,
          vulnerabilities: 1
        },
        startedAt: "2025-04-16T09:30:45Z",
        completedAt: "2025-04-16T09:30:52Z",
      }
    ];
    
    return NextResponse.json({
      success: true,
      scans: whoisScans,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal mendapatkan daftar WHOIS scans" },
      { status: 500 }
    );
  }
}
