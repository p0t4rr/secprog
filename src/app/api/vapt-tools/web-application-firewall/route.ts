import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Fungsi untuk mengupdate konfigurasi WAF
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      enabled, 
      mode, 
      protectionConfig,
      notifications
    } = body;
    
    // Log untuk debugging
    console.log("Mengupdate konfigurasi WAF:");
    console.log("Status:", enabled ? "Aktif" : "Tidak aktif");
    console.log("Mode:", mode);
    console.log("Konfigurasi perlindungan:", protectionConfig);
    console.log("Notifikasi:", notifications);
    
    // Di sini akan ada kode untuk menyimpan konfigurasi ke database
    // dan menerapkan konfigurasi ke WAF container
    
    // Simulasi delay untuk proses penerapan konfigurasi
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Kembalikan respons sukses
    return NextResponse.json({
      success: true,
      message: "Konfigurasi WAF berhasil diperbarui",
      appliedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error mengupdate konfigurasi WAF:", error);
    return NextResponse.json(
      { error: "Gagal mengupdate konfigurasi WAF" },
      { status: 500 }
    );
  }
}

// Fungsi untuk mendapatkan konfigurasi WAF saat ini
export async function GET(request: NextRequest) {
  try {
    // Di sini akan ada kode untuk mengambil konfigurasi dari database
    // Untuk sementara, kita simulasikan dengan data dummy
    
    const wafConfig = {
      enabled: true,
      mode: 'protection', // 'protection', 'learning', 'monitoring'
      protectionConfig: {
        sqlInjection: true,
        xss: true,
        csrf: true,
        fileInclusion: true,
        commandInjection: true,
        pathTraversal: true,
        sensitiveDataExposure: true,
        rateLimiting: true,
        rateLimit: 100,
        ipBlacklist: "45.33.21.18\n103.74.19.104",
        ipWhitelist: "192.168.1.10\n192.168.1.20",
        customRules: "SecRule REQUEST_URI '/admin' 'id:1000,deny,status:403,msg:\"Akses tidak diizinkan\"'"
      },
      notifications: {
        email: true,
        emailAddress: "admin@example.com",
        slack: false,
        slackWebhook: ""
      },
      lastUpdated: "2025-04-16T18:30:45Z"
    };
    
    return NextResponse.json({
      success: true,
      config: wafConfig,
    });
  } catch (error) {
    console.error("Error mendapatkan konfigurasi WAF:", error);
    return NextResponse.json(
      { error: "Gagal mendapatkan konfigurasi WAF" },
      { status: 500 }
    );
  }
}

// Endpoint untuk mendapatkan statistik WAF
export async function PATCH(request: NextRequest) {
  try {
    // Di sini akan ada kode untuk mengambil statistik dari database
    // Untuk sementara, kita simulasikan dengan data dummy
    
    const stats = {
      totalBlocked: 1247,
      todayBlocked: 23,
      topAttackTypes: [
        { type: "SQL Injection", count: 532 },
        { type: "XSS", count: 423 },
        { type: "Path Traversal", count: 156 },
        { type: "Command Injection", count: 89 },
        { type: "File Inclusion", count: 47 }
      ],
      topAttackerIPs: [
        { ip: "192.168.1.105", count: 78, country: "Unknown" },
        { ip: "45.33.21.18", count: 56, country: "Russia" },
        { ip: "103.74.19.104", count: 43, country: "China" },
        { ip: "89.248.165.51", count: 29, country: "Netherlands" },
        { ip: "185.156.73.54", count: 22, country: "Ukraine" }
      ],
      recentAttacks: [
        { timestamp: "2025-04-17T05:42:11", ip: "192.168.1.105", type: "SQL Injection", path: "/api/users", blocked: true },
        { timestamp: "2025-04-17T05:38:27", ip: "45.33.21.18", type: "XSS", path: "/contact", blocked: true },
        { timestamp: "2025-04-17T05:31:05", ip: "103.74.19.104", type: "Path Traversal", path: "/admin", blocked: true },
        { timestamp: "2025-04-17T05:24:19", ip: "89.248.165.51", type: "Command Injection", path: "/search", blocked: true },
        { timestamp: "2025-04-17T05:18:33", ip: "185.156.73.54", type: "File Inclusion", path: "/upload", blocked: true }
      ]
    };
    
    return NextResponse.json({
      success: true,
      stats,
      asOf: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error mendapatkan statistik WAF:", error);
    return NextResponse.json(
      { error: "Gagal mendapatkan statistik WAF" },
      { status: 500 }
    );
  }
}
