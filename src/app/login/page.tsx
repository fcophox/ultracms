"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, Settings2, Loader2, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Connection settings
  const [showConfig, setShowConfig] = useState(false);
  const [customUrl, setCustomUrl] = useState("");
  const [customKey, setCustomKey] = useState("");
  const [isCustomConnected, setIsCustomConnected] = useState(false);

  useEffect(() => {
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(';').shift();
      return "";
    };

    const url = getCookie("supabase_url");
    const key = getCookie("supabase_anon_key");

    if (url && key) {
      setCustomUrl(decodeURIComponent(url));
      setCustomKey(decodeURIComponent(key));
      setIsCustomConnected(true);
    }
  }, []);

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl || !customKey) {
      setError("Please provide both Supabase URL and Anon Key.");
      return;
    }
    
    // Set cookies with a 1 year expiration
    const expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + 1);
    const expiresStr = `; expires=${expiry.toUTCString()}`;
    
    document.cookie = `supabase_url=${encodeURIComponent(customUrl.trim())}; path=/${expiresStr}; SameSite=Lax; Secure`;
    document.cookie = `supabase_anon_key=${encodeURIComponent(customKey.trim())}; path=/${expiresStr}; SameSite=Lax; Secure`;
    
    setIsCustomConnected(true);
    setShowConfig(false);
    setError(null);
    window.location.reload();
  };

  const handleResetConfig = () => {
    document.cookie = "supabase_url=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "supabase_anon_key=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    setCustomUrl("");
    setCustomKey("");
    setIsCustomConnected(false);
    setShowConfig(false);
    setError(null);
    window.location.reload();
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred.");
      setLoading(false);
    }
  };

  return (
    <main className="fixed inset-0 z-[100] flex bg-black overflow-hidden font-sans">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 h-full bg-[#0c0c0e] flex flex-col relative">
        {/* Header / Logo */}
        <div className="absolute top-8 left-8 sm:top-12 sm:left-12 flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-zinc-800/50 flex items-center justify-center border border-zinc-700/50">
            <Layers className="text-white w-4 h-4" />
          </div>
          <span className="text-white font-light text-lg tracking-tight">UltraCMS</span>
        </div>

        {/* Login Form Container */}
        <div className="flex-1 flex items-center justify-center px-6 sm:px-12">
          <div className="w-full max-w-[400px]">
            <h1 className="text-3xl font-light text-white mb-2">Welcome back</h1>
            <p className="text-zinc-400 text-sm mb-8">Sign in to your account</p>

            {error && (
              <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-500 text-[13px]">
                <AlertCircle size={16} />
                <p className="line-clamp-2">{error}</p>
              </div>
            )}

            <form className="space-y-6" onSubmit={handleLogin}>
              <div className="space-y-2">
                <label className="text-[13px] font-light text-zinc-300" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-12 bg-[#18181b] border border-transparent rounded-lg px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[13px] font-light text-zinc-300" htmlFor="password">
                    Password
                  </label>
                  <Link href="#" className="text-[13px] font-medium text-indigo-500 hover:text-indigo-400 transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 bg-[#18181b] border border-transparent rounded-lg px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all tracking-widest"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-[#4F46E5] hover:bg-[#4338ca] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold text-sm transition-colors mt-2 flex items-center justify-center gap-2"
              >
                {loading && <Loader2 size={16} className="animate-spin" />}
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <p className="text-center text-sm text-zinc-400 mt-8">
              Don't have an account?{" "}
              <Link href="#" className="text-white font-semibold hover:underline">
                Sign up
              </Link>
            </p>

            {/* Custom Supabase Repository Connection */}
            <div className="mt-8 pt-8 border-t border-zinc-800/40">
              <button
                type="button"
                onClick={() => setShowConfig(!showConfig)}
                className="w-full flex items-center justify-between py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Settings2 size={14} className={showConfig ? "text-indigo-400 animate-spin" : ""} />
                  {isCustomConnected ? "Custom Project Connected" : "Connect custom repository"}
                </span>
                <span className="text-[10px] text-zinc-500 bg-zinc-850 px-2 py-0.5 rounded-full">
                  {isCustomConnected ? "Custom" : "Default"}
                </span>
              </button>

              {showConfig && (
                <div className="mt-4 space-y-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-850/80 animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-zinc-400" htmlFor="customUrl">
                      Supabase URL
                    </label>
                    <input
                      id="customUrl"
                      type="url"
                      value={customUrl}
                      onChange={(e) => setCustomUrl(e.target.value)}
                      placeholder="https://your-project.supabase.co"
                      className="w-full h-9 bg-zinc-950 border border-zinc-800/80 rounded px-3 text-xs text-white placeholder:text-zinc-700 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium text-zinc-400" htmlFor="customKey">
                      Supabase Anon Key
                    </label>
                    <input
                      id="customKey"
                      type="password"
                      value={customKey}
                      onChange={(e) => setCustomKey(e.target.value)}
                      placeholder="eyJhbGciOiJIUzI1NiIsInR5..."
                      className="w-full h-9 bg-zinc-950 border border-zinc-800/80 rounded px-3 text-xs text-white placeholder:text-zinc-700 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={handleSaveConfig}
                      className="flex-1 h-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[11px] font-semibold transition-colors"
                    >
                      Save & Connect
                    </button>
                    {isCustomConnected && (
                      <button
                        type="button"
                        onClick={handleResetConfig}
                        className="h-8 px-3 bg-red-950/40 hover:bg-red-900/40 border border-red-900/50 text-red-400 rounded text-[11px] font-medium transition-colors"
                      >
                        Reset Default
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer info left */}
        <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12">
          <p className="text-zinc-500 text-xs">
            By continuing, you agree to our{" "}
            <Link href="#" className="underline hover:text-zinc-300 transition-colors">Terms of Service</Link>
            {" "}and{" "}
            <Link href="#" className="underline hover:text-zinc-300 transition-colors">Privacy Policy</Link>.
          </p>
        </div>
      </div>

      {/* Right Side - Branding / Quote */}
      <div className="hidden lg:flex w-1/2 h-full bg-[#050505] flex-col items-center justify-center relative px-20">
        <div className="max-w-[540px]">
          <div className="w-14 h-14 rounded-full bg-zinc-900/80 flex items-center justify-center mb-10 border border-zinc-800/50">
            <Layers className="text-white w-6 h-6" />
          </div>

          <h2 className="text-3xl lg:text-4xl font-light text-white leading-[1.35] tracking-tight mb-10">
            "Connect UltraCMS to any of your Supabase projects instantly. Manage your content, services, messaging, and availability with ease."
          </h2>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center">
              <Layers className="text-zinc-400 w-5 h-5" />
            </div>
            <div>
              <div className="text-white font-medium text-sm">UltraCMS Core</div>
              <div className="text-zinc-500 text-xs">Decoupled Content Engine</div>
            </div>
          </div>
        </div>

        {/* Bottom right settings icon */}
        <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12">
          <button className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800 text-zinc-400 hover:text-white transition-colors">
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
