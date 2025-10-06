import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Mock subscription data for standalone version
    const subscription = {
      id: "sub_demo_user",
      userId: "demo-user",
      tier: "premium",
      status: "active",
      startDate: "2025-01-01T00:00:00Z",
      endDate: "2025-12-31T23:59:59Z",
      features: {
        maxScansPerMonth: 1000,
        maxApiCallsPerMonth: 10000,
        maxStorageGB: 100,
        advancedReporting: true,
        realTimeMonitoring: true,
        customIntegrations: true,
        prioritySupport: true
      },
      usage: {
        scansThisMonth: 45,
        apiCallsThisMonth: 1250,
        storageUsedGB: 12.5
      }
    };
    
    return NextResponse.json({
      success: true,
      subscription
    });
  } catch (error) {
    console.error("Error getting subscription:", error);
    return NextResponse.json(
      { error: "Failed to get subscription information" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { tier, paymentMethod } = await request.json();
    
    if (!tier) {
      return NextResponse.json(
        { error: "Subscription tier is required" },
        { status: 400 }
      );
    }

    // Mock subscription upgrade/downgrade
    const updatedSubscription = {
      id: "sub_demo_user",
      userId: "demo-user",
      tier: tier,
      status: "active",
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      paymentMethod: paymentMethod || "demo",
      message: `Successfully ${tier === 'free' ? 'downgraded' : 'upgraded'} to ${tier} tier`
    };
    
    return NextResponse.json({
      success: true,
      subscription: updatedSubscription
    });
  } catch (error) {
    console.error("Error updating subscription:", error);
    return NextResponse.json(
      { error: "Failed to update subscription" },
      { status: 500 }
    );
  }
}
