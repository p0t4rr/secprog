import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Mock usage data for standalone version
    const usage = {
      userId: "demo-user",
      currentMonth: {
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        scansUsed: 45,
        apiCallsUsed: 1250,
        storageUsedGB: 12.5,
        limits: {
          maxScans: 1000,
          maxApiCalls: 10000,
          maxStorageGB: 100
        },
        percentageUsed: {
          scans: 4.5,
          apiCalls: 12.5,
          storage: 12.5
        }
      },
      lastMonth: {
        month: new Date().getMonth(),
        year: new Date().getFullYear(),
        scansUsed: 78,
        apiCallsUsed: 2340,
        storageUsedGB: 15.2
      },
      dailyUsage: [
        { date: "2025-04-01", scans: 3, apiCalls: 45, storageGB: 0.5 },
        { date: "2025-04-02", scans: 5, apiCalls: 67, storageGB: 0.8 },
        { date: "2025-04-03", scans: 2, apiCalls: 23, storageGB: 0.3 },
        { date: "2025-04-04", scans: 8, apiCalls: 112, storageGB: 1.2 },
        { date: "2025-04-05", scans: 4, apiCalls: 56, storageGB: 0.7 },
        { date: "2025-04-06", scans: 6, apiCalls: 89, storageGB: 0.9 },
        { date: "2025-04-07", scans: 7, apiCalls: 98, storageGB: 1.1 }
      ],
      toolUsage: {
        networkScanner: { count: 15, percentage: 33.3 },
        webScanner: { count: 12, percentage: 26.7 },
        sslAnalyzer: { count: 8, percentage: 17.8 },
        dnsEnumeration: { count: 6, percentage: 13.3 },
        whoisLookup: { count: 4, percentage: 8.9 }
      }
    };
    
    return NextResponse.json({
      success: true,
      usage
    });
  } catch (error) {
    console.error("Error getting usage data:", error);
    return NextResponse.json(
      { error: "Failed to get usage information" },
      { status: 500 }
    );
  }
}
