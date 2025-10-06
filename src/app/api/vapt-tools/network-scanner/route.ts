import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Network Scanner API - Standalone version
export async function POST(request: NextRequest) {
  try {
    const { target, targetIp, targetRange, scanType, portRange } = await request.json();
    
    // Validasi input - accept either 'target' or legacy 'targetIp'/'targetRange'
    const finalTarget = target || targetIp || targetRange;
    if (!finalTarget) {
      return NextResponse.json(
        { error: "Target IP atau range IP diperlukan" },
        { status: 400 }
      );
    }

    // Generate scan ID
    const scanId = `scan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Start network scan simulation
    const scanResults = await performNetworkScan(finalTarget, scanType, portRange);

    // Generate report
    const report = await generateNetworkScanReport(scanId, scanResults, finalTarget, scanType);

    return NextResponse.json({
      scanId: scanId,
      reportId: `report_${scanId}`,
      status: 'completed',
      target: finalTarget,
      scanType,
      summary: {
        hostsScanned: 1,
        portsScanned: scanResults.summary.totalPorts,
        openPorts: scanResults.openPorts.length,
        vulnerabilities: scanResults.vulnerabilities?.length || 0
      },
      openPorts: scanResults.openPorts,
      services: scanResults.services,
      vulnerabilities: scanResults.vulnerabilities || []
    });

  } catch (error) {
    console.error('Network scan error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

// Fungsi untuk mendapatkan daftar pemindaian jaringan
export async function GET(request: NextRequest) {
  try {
    // Di sini akan ada kode untuk mengambil data dari database
    // Untuk sementara, kita simulasikan dengan data dummy
    
    const scans = [
      {
        id: "netscan_1681701234567",
        targetIp: "192.168.1.1",
        scanType: 'full',
        status: 'completed',
        findings: {
          openPorts: 8,
          vulnerableServices: 2,
          criticalIssues: 1,
        },
        startedAt: "2025-04-16T09:30:45Z",
        completedAt: "2025-04-16T09:38:12Z",
      },
      {
        id: "netscan_1681712345678",
        targetRange: "10.0.0.1-10.0.0.50",
        scanType: 'quick',
        status: 'completed',
        findings: {
          openPorts: 35,
          vulnerableServices: 5,
          criticalIssues: 0,
        },
        startedAt: "2025-04-16T14:15:23Z",
        completedAt: "2025-04-16T14:22:56Z",
      },
      {
        id: "netscan_1681723456789",
        targetIp: "172.16.0.1",
        scanType: 'vuln',
        status: 'in_progress',
        startedAt: "2025-04-17T07:15:12Z",
        completedAt: null,
      },
    ];
    
    return NextResponse.json({
      success: true,
      scans,
    });
  } catch (error) {
    console.error("Error mendapatkan daftar pemindaian jaringan:", error);
    return NextResponse.json(
      { error: "Gagal mendapatkan daftar pemindaian jaringan" },
      { status: 500 }
    );
  }
}

// Network scan using real scanner engine
async function performNetworkScan(target: string, scanType: string, portRange?: string) {
  const { CustomNetworkScanner } = await import('@/lib/scanners/network-scanner');
  const scanner = new CustomNetworkScanner();
  
  console.log(`Starting real network scan for: ${target}`);
  const scanResults = await scanner.scanTarget(target, {
    scanType: scanType as any,
    portRange: portRange || '1-1000'
  });
  
  console.log(`Network scan completed. Found ${scanResults.openPorts.length} open ports`);
  return scanResults;
}

function getServiceName(port: number): string {
  const serviceMap: { [key: number]: string } = {
    21: 'FTP',
    22: 'SSH',
    23: 'Telnet',
    25: 'SMTP',
    53: 'DNS',
    80: 'HTTP',
    110: 'POP3',
    143: 'IMAP',
    443: 'HTTPS',
    993: 'IMAPS',
    995: 'POP3S'
  };
  return serviceMap[port] || 'Unknown';
}

// Generate network scan report
async function generateNetworkScanReport(scanId: string, scanResults: any, target: string, scanType: string) {
  const reportData = {
    target,
    scanType,
    timestamp: new Date().toISOString(),
    summary: {
      hostsScanned: 1,
      portsScanned: scanResults.summary.totalPorts,
      openPorts: scanResults.openPorts.length,
      vulnerabilities: scanResults.vulnerabilities?.length || 0
    },
    openPorts: scanResults.openPorts,
    services: scanResults.services,
    vulnerabilities: scanResults.vulnerabilities || []
  };

  return {
    scanId,
    ...reportData,
    recommendations: [
      'Review and secure all open ports',
      'Update service versions to latest stable releases',
      'Implement proper firewall rules',
      'Regular security monitoring and scanning'
    ]
  };
}
