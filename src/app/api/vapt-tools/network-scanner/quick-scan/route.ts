import { NextResponse } from "next/server";

// Definisi untuk runtime Edge
export const runtime = "edge";

// Cache untuk hasil quick scan
const quickScanCache = new Map<string, any>();

// Fungsi untuk melakukan quick scan atau mengambil dari cache
async function performQuickScan(target: string) {
  // Buat cache key dari target
  const cacheKey = `quick-scan-${target}`;
  
  // Cek apakah hasil sudah ada di cache
  if (quickScanCache.has(cacheKey)) {
    const cachedResult = quickScanCache.get(cacheKey);
    const now = Date.now();
    
    // Jika cache masih valid (15 menit), gunakan cache
    if (cachedResult._cachedAt && now - cachedResult._cachedAt < 15 * 60 * 1000) {
      return {
        ...cachedResult,
        fromCache: true
      };
    }
  }
  
  try {
    // Jika tidak ada di cache atau sudah expired, panggil service
    const scannerServiceUrl = process.env.NETWORK_SCANNER_URL || "http://localhost:3008";
    const response = await fetch(`${scannerServiceUrl}/quick-scan`, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ target }),
    });
    
    if (!response.ok) {
      throw new Error(`Failed to perform quick scan: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Simpan di cache dengan timestamp
    quickScanCache.set(cacheKey, {
      ...data,
      _cachedAt: Date.now()
    });
    
    // Bersihkan cache yang sudah terlalu banyak (maksimal 100 entri)
    if (quickScanCache.size > 100) {
      const oldestKey = [...quickScanCache.entries()]
        .sort((a, b) => a[1]._cachedAt - b[1]._cachedAt)[0][0];
      quickScanCache.delete(oldestKey);
    }
    
    return data;
  } catch (error) {
    console.error("Error performing quick scan:", error);
    
    // Fallback data untuk demo
    const ports = [
      { port: 22, service: "SSH", state: "open" },
      { port: 80, service: "HTTP", state: "open" },
      { port: 443, service: "HTTPS", state: "open" },
      { port: 3306, service: "MySQL", state: Math.random() > 0.5 ? "open" : "closed" }
    ];
    
    const fallbackData = {
      target,
      timestamp: new Date().toISOString(),
      scanDuration: Math.floor(Math.random() * 5) + 1,
      openPorts: ports.filter(p => p.state === "open").length,
      ports,
      _isFallback: true,
      _cachedAt: Date.now()
    };
    
    // Simpan fallback di cache
    quickScanCache.set(cacheKey, fallbackData);
    
    return fallbackData;
  }
}

export async function POST(request: Request) {
  try {
    // Parse request body
    const body = await request.json();
    const { target } = body;
    
    if (!target) {
      return new NextResponse(
        JSON.stringify({ error: "Target diperlukan" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    
    // Validasi format target (IP address atau domain)
    const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/;
    
    if (!ipRegex.test(target) && !domainRegex.test(target)) {
      return new NextResponse(
        JSON.stringify({ error: "Format target tidak valid. Gunakan IP address atau domain." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    
    // Lakukan quick scan
    const scanResult = await performQuickScan(target);
    
    // Set header untuk cache-control
    const headers = new Headers({
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300, s-maxage=900, stale-while-revalidate=1800"
    });
    
    return new NextResponse(
      JSON.stringify(scanResult),
      { status: 200, headers }
    );
  } catch (error) {
    console.error("Error in quick scan API:", error);
    return new NextResponse(
      JSON.stringify({ error: "Terjadi kesalahan saat melakukan quick scan" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
