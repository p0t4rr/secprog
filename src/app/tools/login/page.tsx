"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Lock, User, ArrowLeft, BarChart3, Globe, Activity, Shield } from "lucide-react";
import Link from "next/link";

// Tambahkan komponen ikon Google
function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g>
        <path d="M21.805 10.023h-9.765v3.954h5.617c-.242 1.242-1.484 3.648-5.617 3.648-3.375 0-6.125-2.789-6.125-6.125s2.75-6.125 6.125-6.125c1.922 0 3.211.82 3.953 1.523l2.703-2.633c-1.711-1.57-3.922-2.539-6.656-2.539-5.523 0-10 4.477-10 10s4.477 10 10 10c5.773 0 9.594-4.055 9.594-9.773 0-.656-.07-1.156-.156-1.629z" fill="#FFC107"/>
        <path d="M3.152 7.345l3.25 2.383c.883-1.664 2.523-2.789 4.383-2.789 1.055 0 2.031.367 2.789 1.086l2.789-2.719c-1.523-1.414-3.492-2.305-5.578-2.305-3.398 0-6.25 2.195-7.32 5.344z" fill="#FF3D00"/>
        <path d="M12.785 22.07c2.523 0 4.648-.828 6.195-2.258l-2.852-2.336c-.789.555-1.828.945-3.344.945-2.57 0-4.75-1.734-5.523-4.07l-3.242 2.5c1.523 3.07 4.734 5.219 8.766 5.219z" fill="#4CAF50"/>
        <path d="M21.805 10.023h-9.765v3.954h5.617c-.242 1.242-1.484 3.648-5.617 3.648-3.375 0-6.125-2.789-6.125-6.125s2.75-6.125 6.125-6.125c1.922 0 3.211.82 3.953 1.523l2.703-2.633c-1.711-1.57-3.922-2.539-6.656-2.539-5.523 0-10 4.477-10 10s4.477 10 10 10c5.773 0 9.594-4.055 9.594-9.773 0-.656-.07-1.156-.156-1.629z" fill="#1976D2"/>
      </g>
    </svg>
  );
}

export default function VAPTLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (email === "superadmin@lienka.my.id" && password === "superadmin123") {
        localStorage.setItem('vapt-session', JSON.stringify({
          userId: "0",
          email,
          name: "Super Admin",
          tier: "enterprise",
          role: "superadmin",
          loginTime: new Date().toISOString()
        }));
        const redirect = (searchParams && searchParams.get("redirect")) || "/vapt-tools/dashboard";
        router.push(redirect);
      } else if (email === "demo@lienka.my.id" && password === "password") {
        localStorage.setItem('vapt-session', JSON.stringify({
          userId: "1",
          email,
          name: "Demo User",
          tier: "professional",
          role: "user",
          loginTime: new Date().toISOString()
        }));
        const redirect = (searchParams && searchParams.get("redirect")) || "/vapt-tools/dashboard";
        router.push(redirect);
      } else {
        setError("Email atau password salah. Coba superadmin@lienka.my.id / superadmin123 atau demo@lienka.my.id / password");
        setLoading(false);
    }
    }, 1200);
  };

  const handleDemoLogin = () => {
    setEmail("demo@lienka.my.id");
    setPassword("password");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back to Home */}
        <div className="mb-6">
          <Link 
            href="/vapt-tools" 
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to VAPT Tools
          </Link>
        </div>
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              VAPT Tools Login
            </CardTitle>
            <CardDescription className="text-gray-600">
              Access your advanced vulnerability assessment tools
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Demo Notice - Only show in development */}
            {process.env.NEXT_PUBLIC_SHOW_TEST_CREDENTIALS === 'true' && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 text-xs font-bold">!</span>
                    </div>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">⚠️ Development Mode - Test Credentials</h3>
                    <p className="text-sm text-blue-700 mt-1">
                      Use demo credentials to explore the full VAPT Tools dashboard
                    </p>
                    <div className="text-xs text-blue-800 mt-2 space-y-1">
                      <div><strong>Super Admin:</strong> superadmin@lienka.my.id / superadmin123</div>
                      <div><strong>Demo User:</strong> demo@lienka.my.id / password</div>
                    </div>
                    <div className="text-xs text-red-600 mt-2 font-medium">
                      🚨 PERINGATAN: Ini hanya untuk development/demo!
                    </div>
                    <Button 
                      onClick={handleDemoLogin}
                      variant="outline" 
                      size="sm" 
                      className="mt-2 border-blue-300 text-blue-700 hover:bg-blue-50"
                    >
                      Fill Demo Credentials
                    </Button>
                  </div>
                </div>
              </div>
            )}
            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              {error && <div className="text-red-600 text-sm text-center font-medium">{error}</div>}
              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In to VAPT Tools"}
              </Button>
            </form>
            {/* Features Preview */}
            <div className="pt-6 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-900 mb-3">What you'll get access to:</h4>
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <BarChart3 className="h-4 w-4 mr-3 text-blue-600" />
                  Advanced VAPT Dashboard & Analytics
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Globe className="h-4 w-4 mr-3 text-green-600" />
                  Web, API, and Network Scanners
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Activity className="h-4 w-4 mr-3 text-orange-600" />
                  Real Time Security Monitoring
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Shield className="h-4 w-4 mr-3 text-purple-600" />
                  Professional Reporting & Export
                </div>
              </div>
            </div>
            {/* Alternative Access */}
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-3">
                Don't have an account?
              </p>
              <div className="space-y-2">
              <Button
                  onClick={() => router.push("/vapt-tools")}
                variant="outline"
                  className="w-full"
                >
                  Continue with Demo Mode
                </Button>
                <Button 
                  onClick={() => router.push("/contact")}
                  variant="ghost" 
                  className="w-full text-blue-600 hover:text-blue-700"
              >
                  Request Enterprise Access
              </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Powered by Lienka Security Platform</p>
        </div>
      </div>
    </div>
  );
}