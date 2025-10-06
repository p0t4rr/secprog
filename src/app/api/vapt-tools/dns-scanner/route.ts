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

    // Validate domain format
    const domainRegex = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)*[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
    if (!domainRegex.test(target)) {
      return NextResponse.json(
        { error: "Format domain tidak valid" },
        { status: 400 }
      );
    }

    // Generate scan ID
    const scanId = `dns-scan-${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Perform DNS enumeration using real scanner
    const scanResults = await performDNSScan(target, options);

    console.log(`DNS enumeration completed for: ${target}`);

    return NextResponse.json({
      scanId,
      reportId: `report_${scanId}`,
      status: 'completed',
      target: target,
      summary: {
        totalRecords: scanResults.records.length,
        subdomains: scanResults.subdomains.length,
        vulnerabilities: scanResults.vulnerabilities.length
      },
      records: scanResults.records,
      subdomains: scanResults.subdomains,
      vulnerabilities: scanResults.vulnerabilities,
      nameservers: scanResults.nameservers,
      mailServers: scanResults.mailServers,
      txtRecords: scanResults.txtRecords,
      dnssec: scanResults.dnssec,
      zoneTransfer: scanResults.zoneTransfer
    });

  } catch (error) {
    console.error('DNS enumeration error:', error);
    return NextResponse.json(
      { error: 'DNS enumeration failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

// DNS enumeration function
async function performDNSScan(target: string, options: any) {
  const { DNSScanner } = await import('@/lib/scanners/dns-scanner');
  const scanner = new DNSScanner();
  
  console.log(`Starting DNS enumeration for: ${target}`);
  const scanResults = await scanner.scanTarget(target, {
    includeSubdomains: options.includeSubdomains !== false,
    checkZoneTransfer: options.checkZoneTransfer || false,
    checkDNSSEC: options.checkDNSSEC || false,
    checkReverseDNS: options.checkReverseDNS || false,
    bruteforceSubdomains: options.bruteforceSubdomains || false,
    maxSubdomains: options.maxSubdomains || 100,
    timeout: options.timeout || 10000
  });
  
  console.log(`DNS enumeration completed. Found ${scanResults.records.length} records and ${scanResults.subdomains.length} subdomains`);
  return scanResults;
}

export async function GET(request: NextRequest) {
  try {
    // Return DNS scan history
    const dnsScans = [
      {
        id: "dns_1681701234567",
        target: "example.com",
        status: 'completed',
        findings: {
          records: 25,
          subdomains: 12,
          vulnerabilities: 2,
          dnssec: false
        },
        startedAt: "2025-04-16T09:30:45Z",
        completedAt: "2025-04-16T09:32:12Z",
      },
      {
        id: "dns_1681712345678",
        target: "test.example.com",
        status: 'completed',
        findings: {
          records: 18,
          subdomains: 8,
          vulnerabilities: 1,
          dnssec: true
        },
        startedAt: "2025-04-16T14:15:23Z",
        completedAt: "2025-04-16T14:16:45Z",
      }
    ];
    
    return NextResponse.json({
      success: true,
      scans: dnsScans,
    });
  } catch (error) {
    console.error("Error mendapatkan daftar DNS scans:", error);
    return NextResponse.json(
      { error: "Gagal mendapatkan daftar DNS scans" },
      { status: 500 }
    );
  }
}
