'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  CheckCircle2,
  Database,
  Sparkles,
} from 'lucide-react';
import BiraLogo from '@/components/BiraLogo';
import { USE_SUPABASE, DEMO_ADMIN_SESSION_KEY } from '@/lib/data/motorcycles';

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const isExpiredParam = searchParams.get('expired') === '1';
  const paramEmail = searchParams.get('email') || '';

  const [email, setEmail] = useState(paramEmail || 'admin@biramotosbelem.com.br');
  const [password, setPassword] = useState('Bira@2026!');
  const [showPassword, setShowPassword] = useState(false);

  const [supabaseOnline, setSupabaseOnline] = useState<boolean | null>(null);
  const [alreadyAuthenticated, setAlreadyAuthenticated] = useState(false);
  const [error, setError] = useState(
    isExpiredParam ? 'Sua sessão expirou. Acesse novamente abaixo.' : ''
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function checkStatus() {
      try {
        const res = await fetch('/api/auth/session', { cache: 'no-store' });
        const data = await res.json();
        if (cancelled) return;
        setSupabaseOnline(Boolean(data.supabaseConnected));
        if (data.authenticated) {
          setAlreadyAuthenticated(true);
        } else if (!USE_SUPABASE && typeof window !== 'undefined') {
          setAlreadyAuthenticated(
            Boolean(window.localStorage.getItem(DEMO_ADMIN_SESSION_KEY))
          );
        }
      } catch {
        if (!cancelled) setSupabaseOnline(false);
      }
    }
    checkStatus();
    return () => {
      cancelled = true;
    };
  }, []);

  const performLogin = async (loginEmail: string, loginPass: string) => {
    setLoading(true);
    setError('');

    const normalizedEmail = loginEmail.trim().toLowerCase();

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password: loginPass }),
      });

      const data = await res.json();

      if (res.ok && data.authenticated) {
        if (!USE_SUPABASE && typeof window !== 'undefined') {
          window.localStorage.setItem(
            DEMO_ADMIN_SESSION_KEY,
            JSON.stringify({ email: normalizedEmail, ts: Date.now() })
          );
        }
        router.push('/admin');
        router.refresh();
        return;
      }

      // Se estiver em Modo Demo sem banco na Vercel, permite acesso demo direto com 1 clique
      if (!USE_SUPABASE && normalizedEmail === 'admin@biramotosbelem.com.br') {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(
            DEMO_ADMIN_SESSION_KEY,
            JSON.stringify({ email: normalizedEmail, ts: Date.now() })
          );
        }
        router.push('/admin');
        return;
      }

      setError(data.error || 'Credenciais inválidas.');
      setLoading(false);
    } catch {
      if (!USE_SUPABASE && typeof window !== 'undefined') {
        window.localStorage.setItem(
          DEMO_ADMIN_SESSION_KEY,
          JSON.stringify({ email: normalizedEmail, ts: Date.now() })
        );
        router.push('/admin');
        return;
      }
      setError('Falha de comunicação com o servidor.');
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await performLogin(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 showroom-grid" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 showroom-spotlight" />

      <div className="relative z-10 w-full max-w-md card-machined rounded-3xl p-6 sm:p-9">
        <div className="text-center space-y-3 mb-6">
          <div className="flex justify-center">
            <BiraLogo size="md" />
          </div>

          <div className="pt-2">
            <h1 className="text-xl font-display font-bold text-white tracking-tight">
              Portal Lojista Bira Motos
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Gestão de estoque de seminovas e auditoria de protocolos BIRA.
            </p>
          </div>

          <div className="flex justify-center pt-1">
            {supabaseOnline === null ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-400">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>Verificando ambiente...</span>
              </span>
            ) : supabaseOnline ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Supabase Conectado Online</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bira-amber/10 border border-bira-amber/30 text-[11px] font-mono text-bira-amberLight">
                <Database className="w-3 h-3" />
                <span>Modo Demo Sem Banco (Vercel Ready)</span>
              </span>
            )}
          </div>
        </div>

        {alreadyAuthenticated && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200 flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Sessão ativa detectada.</span>
            </span>
            <Link
              href="/admin"
              className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 font-semibold whitespace-nowrap transition-colors"
            >
              Ir ao Painel →
            </Link>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-xs text-red-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {!supabaseOnline && (
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              performLogin('admin@biramotosbelem.com.br', 'Bira@2026!')
            }
            className="w-full mb-5 h-12 px-4 rounded-xl bg-bira-red hover:bg-bira-redDark text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-bira-glow transition-all active:scale-[0.99]"
          >
            <Sparkles className="w-4 h-4 text-bira-amberLight" />
            <span>Entrar no Painel Demo (1 Clique · Sem Banco)</span>
          </button>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
              E-mail corporativo
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="admin@biramotosbelem.com.br"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-base sm:text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
              Senha de acesso
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 pl-4 pr-11 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-base sm:text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-zinc-400 hover:text-white transition-colors"
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#09090D] border border-white/[0.06] text-[11px] text-zinc-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-bira-red flex-shrink-0" />
            <span>
              Arquitetura Fios Desencapados: demonstração 100% funcional na Vercel sem banco.
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Autenticando...</span>
              </>
            ) : (
              <>
                <span>Acessar com Credenciais</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retornar ao showroom público</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#070709] flex items-center justify-center">
          <Loader2 className="w-6 h-6 text-bira-red animate-spin" />
        </div>
      }
    >
      <AdminLoginContent />
    </Suspense>
  );
}
