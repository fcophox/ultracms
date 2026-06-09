"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, ExternalLink, LogOut, Database, Link2Off } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [supabaseUrl, setSupabaseUrl] = useState<string | null>(null);
  const [isCustom, setIsCustom] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserEmail(user.email ?? null);
      }
    };
    getUser();

    // Read cookie or fallback to env var
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(';').shift();
      return "";
    };

    const cookieUrl = getCookie("supabase_url");
    if (cookieUrl) {
      setSupabaseUrl(decodeURIComponent(cookieUrl));
      setIsCustom(true);
    } else {
      setSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || null);
      setIsCustom(false);
    }
  }, [supabase.auth]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const handleDisconnect = () => {
    document.cookie = "supabase_url=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "supabase_anon_key=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    window.location.reload();
  };

  const navItems = [
    { name: "Home", href: "/dashboard" },
    { name: "Artículos", href: "/dashboard/articles" },
    { name: "Servicios", href: "/dashboard/services" },
    { name: "Mensajes", href: "/dashboard/clients" },
    { name: "Calendario", href: "/dashboard/calendar" },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex bg-background text-foreground overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-[260px] h-full bg-surface border-r border-border/50 flex flex-col">
        <div className="p-8">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="font-medium text-lg tracking-tight text-foreground">UltraCMS</span>
            <span className="text-muted text-sm">CMS</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/dashboard");
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-4 py-2.5 rounded-lg text-[13px] font-medium transition-colors ${
                  isActive
                    ? "bg-surface/50 text-foreground"
                    : "text-muted hover:text-foreground hover:bg-muted/10"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer / Connection Details */}
        <div className="p-6 space-y-3 border-t border-border/20 bg-surface/10">
          {supabaseUrl && (
            <div className="p-3 rounded-lg bg-surface/50 border border-border/40 text-[10px] space-y-1.5">
              <span className="font-semibold text-[9px] uppercase tracking-wider text-muted flex items-center gap-1">
                <Database size={10} className="text-indigo-400" />
                Repository URL
              </span>
              <span className="block truncate text-foreground/80 font-mono" title={supabaseUrl}>
                {supabaseUrl}
              </span>
              {isCustom && (
                <button
                  onClick={handleDisconnect}
                  className="mt-1 flex items-center gap-1 text-red-500 hover:text-red-400 font-medium text-[9px] transition-colors"
                >
                  <Link2Off size={10} />
                  Reset to default
                </button>
              )}
            </div>
          )}

          <div className="space-y-1">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-muted/10 transition-colors text-[12px] font-medium text-muted hover:text-red-450"
            >
              Cerrar sesión
              <LogOut size={12} />
            </button>
            
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-surface/30 hover:bg-muted/20 transition-colors text-[12px] font-medium text-foreground/80"
            >
              Ver sitio web
              <ExternalLink size={12} className="text-muted/85" />
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Page Content */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
