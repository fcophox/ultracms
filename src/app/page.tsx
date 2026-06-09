"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Layers, ArrowRight, Database } from "lucide-react";
import { motion } from "framer-motion";

export default function RootPage() {
  return (
    <main className="min-h-screen flex flex-col justify-between relative bg-background text-foreground transition-colors duration-300 font-sans overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] dark:bg-primary/5" />
        <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[120px] dark:bg-secondary/5" />
      </div>

      {/* Top Header */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-surface border border-border/60 flex items-center justify-center shadow-sm">
            <Layers className="text-primary w-4.5 h-4.5" />
          </div>
          <span className="font-semibold text-[15px] tracking-tight">ultra CMS</span>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </header>

      {/* Hero Body */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto z-10 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary tracking-wide">
            Decoupled Content Engine
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.15] text-foreground">
            Bienvenido a <span className="font-semibold bg-gradient-to-r from-primary via-[#a78bfa] to-secondary bg-clip-text text-transparent">UltraCMS</span>
          </h1>

          <p className="text-muted text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed font-light">
            Un gestor de contenidos Headless premium y white-label. Conéctalo dinámicamente a cualquier proyecto de Supabase y administra artículos, servicios, prospectos y disponibilidad en tiempo real.
          </p>
        </motion.div>

        {/* Buttons Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto"
        >
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-foreground text-background font-semibold text-[14px] hover:bg-foreground/90 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-foreground/5 hover:scale-[1.02] duration-200"
          >
            Acceder al Panel
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="https://github.com/ultracms/ultracms-website/blob/main/SUPABASE_SCHEMA.md"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-surface border border-border/80 hover:bg-muted/10 hover:border-border text-foreground font-semibold text-[14px] transition-all flex items-center justify-center gap-2 hover:scale-[1.02] duration-200"
          >
            <Database size={16} className="text-muted" />
            Guía Supabase SQL
          </a>
        </motion.div>
      </div>

      {/* Footer Info */}
      <footer className="w-full max-w-6xl mx-auto px-6 py-8 text-center text-xs text-muted/60 z-10 border-t border-border/10">
        <p>© 2026 ultra CMS. Todos los derechos reservados. Licencia MIT.</p>
      </footer>

      {/* Decorative noise grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-[0.03] mix-blend-overlay pointer-events-none -z-10" />
    </main>
  );
}
