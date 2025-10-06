import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Fungsi untuk memulai pengujian keamanan API
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      baseUrl, 
      authType, 
      authConfig, 
      testTypes, 
      endpoints 
    } = body;
    
    // Validasi input
    if (!baseUrl) {
      return NextResponse.json(
        { error: "URL dasar API diperlukan" },
        { status: 400 }
      );
    }
    
    // Di sini akan ada kode untuk mengirim tugas ke sistem antrian
    // Untuk sementara, kita simulasikan dengan mengembalikan ID pengujian
    const testId = `apitest_${Date.now()}`;
    
    // Log untuk debugging
    console.log(`Memulai pengujian keamanan API untuk ${baseUrl} dengan ID: ${testId}`);
    console.log("Jenis autentikasi:", authType);
    console.log("Jenis pengujian:", testTypes);
    console.log("Endpoint yang akan diuji:", endpoints);
    
    // Simpan data pengujian ke database (simulasi)
    const testData = {
      id: testId,
      baseUrl,
      authType,
      authConfig,
      testTypes,
      endpoints,
      status: 'pending',
      createdAt: new Date().toISOString(),
      userId: "user123", // Nanti akan diambil dari sesi autentikasi
    };
    
    // Kembalikan respons dengan ID pengujian
    return NextResponse.json({
      success: true,
      message: "Pengujian keamanan API dimulai",
      testId,
      estimatedTime: "5-15 menit",
    });
  } catch (error) {
    console.error("Error memulai pengujian keamanan API:", error);
    return NextResponse.json(
      { error: "Gagal memulai pengujian keamanan API" },
      { status: 500 }
    );
  }
}

// Fungsi untuk mendapatkan daftar pengujian keamanan API
export async function GET(request: NextRequest) {
  try {
    // Di sini akan ada kode untuk mengambil data dari database
    // Untuk sementara, kita simulasikan dengan data dummy
    
    const tests = [
      {
        id: "apitest_1681701234567",
        baseUrl: "https://api.example.com",
        authType: 'bearer',
        testTypes: ["authentication", "authorization", "injection"],
        status: 'completed',
        vulnerabilities: {
          high: 2,
          medium: 5,
          low: 8,
          info: 3,
        },
        startedAt: "2025-04-16T10:30:45Z",
        completedAt: "2025-04-16T10:42:12Z",
      },
      {
        id: "apitest_1681712345678",
        baseUrl: "https://dev-api.myapp.com",
        authType: 'apikey',
        testTypes: ["authentication", "datavalidation", "ratelimiting"],
        status: 'completed',
        vulnerabilities: {
          high: 0,
          medium: 3,
          low: 6,
          info: 4,
        },
        startedAt: "2025-04-16T15:15:23Z",
        completedAt: "2025-04-16T15:28:56Z",
      },
      {
        id: "apitest_1681723456789",
        baseUrl: "https://staging-api.myapp.com",
        authType: 'oauth2',
        testTypes: ["authentication", "authorization", "injection", "datavalidation", "ratelimiting"],
        status: 'in_progress',
        startedAt: "2025-04-17T07:15:12Z",
        completedAt: null,
      },
    ];
    
    return NextResponse.json({
      success: true,
      tests,
    });
  } catch (error) {
    console.error("Error mendapatkan daftar pengujian keamanan API:", error);
    return NextResponse.json(
      { error: "Gagal mendapatkan daftar pengujian keamanan API" },
      { status: 500 }
    );
  }
}
