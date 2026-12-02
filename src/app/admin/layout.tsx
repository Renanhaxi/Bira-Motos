'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Bike,
  Users,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Database,
  Menu,
  X,
} from 'lucide-react';
import BiraLogo from '@/components/BiraLogo';
import { USE_SUPABASE, DEMO_ADMIN_SESSION_KEY } from '@/lib/data/motorcycles';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [userEmail, setUserEmail] = useState('');
  const [supabaseConnected, setSupabaseConnected] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (isLoginPage) {
      setChecking(false);
      return;
    }

    let cancelled = false;
    async function verify() {
      try {
        const res = await fetch('/api/auth/session', { cache: 'no-store' });
        const data = await res.json();
        if (cancelled) return;

        if (data.authenticated) {
          setUserEmail(data.email || 'admin@biramotosbelem.com.br');
          setSupabaseConnected(Boolean(data.supabaseConnected));
          setChecking(false);
          return;
        }

        // Fallback resiliente para Vercel / Demo sem banco de dados ativo
        if (!USE_SUPABASE && typeof window !== 'undefined') {
          const demoRaw = window.localStorage.getItem(DEMO_ADMIN_SESSION_KEY);
          if (demoRaw) {
            try {
              const parsed = JSON.parse(demoRaw);
              if (parsed?.email) {
                setUserEmail(parsed.email);
                setSupabaseConnected(false);
                setChecking(false);
                return;
              }
            } catch {}
          }
        }

        router.replace('/admin/login');
      } catch {
        // Caso a API falhe offline ou em preview estático, mantém demo local se habilitado
        if (!USE_SUPABASE && typeof window !== 'undefined') {
          const demoRaw = window.localStorage.getItem(DEMO_ADMIN_SESSION_KEY);
          if (demoRaw) {
            setUserEmail('admin@biramotosbelem.com.br');
            setSupabaseConnected(false);
            setChecking(false);
            return;
          }
        }
        if (!cancelled) router.replace('/admin/login');
      }
    }

    verify();
    return () => {
      cancelled = true;
    };
  }, [isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-[#070709] flex items-center justify-center">
        <div className="w-7 h-7 border-2 border-bira-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const handleLogout = async () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(DEMO_ADMIN_SESSION_KEY);
    }
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {}
    router.replace('/admin/login');
  };

  const navItems = [
    { label: 'Visão Geral', href: '/admin', icon: LayoutDashboard },
    { label: 'Estoque de Motos', href: '/admin/estoque', icon: Bike },
    { label: 'Leads & Protocolos', href: '/admin/leads', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-[#F8F8FA] flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0B0B0F] border-r border-white/[0.07] flex-shrink-0">
        <div className="p-6 border-b border-white/[0.06]">
          <Link href="/admin" className="inline-block">
            <BiraLogo size="sm" />
          </Link>
          <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-500 mt-2">
            Backoffice Bira Motos
          </span>
        </div>

        <div className="p-3.5 mx-4 my-4 rounded-xl bg-[#070709] border border-white/[0.06] space-y-2">
          <div className="flex items-center gap-2 text-xs text-zinc-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            <span className="truncate font-mono text-[11px]">{userEmail}</span>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-mono">
            <Database className="w-3 h-3 text-zinc-400" />
            {supabaseConnected ? (
              <span className="text-emerald-400 font-semibold">
                Supabase Ativo (Produção)
              </span>
            ) : (
              <span className="text-bira-amberLight">
                Modo Demo Sem Banco
              </span>
            )}
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  active
                    ? 'bg-bira-red text-white font-semibold shadow-bira-glow'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.8} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/[0.06] space-y-1.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Abrir Vitrine Pública</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-red-400 hover:bg-red-950/30 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Encerrar Sessão</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3.5 bg-[#0B0B0F] border-b border-white/[0.07]">
        <Link href="/admin" className="flex items-center gap-2">
          <BiraLogo size="sm" />
        </Link>

        <div className="flex items-center gap-2">
          {!supabaseConnected && (
            <span className="px-2 py-0.5 rounded bg-bira-amber/15 border border-bira-amber/30 text-[10px] font-mono text-bira-amberLight">
              Demo
            </span>
          )}
          <button
            type="button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-300"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <div className="md:hidden bg-[#0B0B0F] border-b border-white/[0.07] p-4 space-y-1.5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileNavOpen(false)}
              className={`block py-2.5 px-3 rounded-lg text-xs font-medium ${
                pathname === item.href
                  ? 'bg-bira-red text-white font-semibold'
                  : 'text-zinc-200 hover:bg-white/[0.05]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/"
            onClick={() => setMobileNavOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-xs text-zinc-400 hover:text-white"
          >
            Abrir Vitrine Pública
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="block w-full text-left py-2.5 px-3 text-xs text-red-400 font-medium"
          >
            Encerrar Sessão
          </button>
        </div>
      )}

      <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
