'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Clock, Menu, X, Lock, ArrowUpRight, PhoneCall } from 'lucide-react';
import BiraLogo from './BiraLogo';
import LeadCaptureModal from './LeadCaptureModal';
import {
  BIRA_ADDRESS_SHORT,
  BIRA_HOURS,
  BIRA_PHONE_DISPLAY,
} from '@/lib/whatsapp';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [leadModalOpen, setLeadModalOpen] = useState(false);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { label: 'Seminovas', href: '/#estoque', active: pathname === '/' },
    {
      label: 'Avaliar na Troca',
      href: '/fipe-troca',
      badge: 'Entrada',
      active: pathname === '/fipe-troca',
    },
    { label: 'Sob Encomenda', href: '/encomenda', active: pathname === '/encomenda' },
    { label: 'Loja Belém', href: '/#localizacao', active: false },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#070709]/90 backdrop-blur-xl border-b border-white/[0.07]">
        {/* Architectural Top Utility Strip */}
        <div className="hidden sm:block bg-[#000000] border-b border-white/[0.06] px-4 lg:px-8 py-1.5 text-[11px] text-zinc-400">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-1.5 text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-bira-red" strokeWidth={1.9} />
                <span>{BIRA_ADDRESS_SHORT}</span>
              </span>
              <span className="hidden md:inline-block h-3 w-px bg-white/10" />
              <span className="hidden md:flex items-center gap-1.5 text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-bira-red" />
                <span>Grupo Bira · Tradição desde 1978</span>
              </span>
            </div>

            <div className="flex items-center gap-5">
              <span className="hidden lg:flex items-center gap-1.5 text-zinc-400">
                <Clock className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.75} />
                <span>{BIRA_HOURS}</span>
              </span>
              <Link
                href="/admin/login"
                className="text-zinc-500 hover:text-zinc-200 transition-colors flex items-center gap-1 font-medium"
              >
                <Lock className="w-3 h-3" strokeWidth={1.75} />
                <span>Portal Lojista</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Header Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[76px]">
            {/* Official HD Vector Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 focus:outline-none group"
              aria-label="Bira Motos Belém - Página inicial"
            >
              <BiraLogo
                size="md"
                showTagline
                className="group-hover:opacity-95 transition-opacity"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg text-[13.5px] font-medium transition-all flex items-center gap-2 ${
                    item.active
                      ? 'text-white bg-white/[0.06]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider bg-bira-red/15 text-bira-redLight border border-bira-red/30">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setLeadModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-bira-red hover:bg-bira-redDark text-white text-xs font-semibold transition-all shadow-bira-glow active:scale-[0.99]"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span>Central WhatsApp</span>
                <span className="hidden xl:inline text-white/90 font-mono font-normal pl-2 border-l border-white/25">
                  {BIRA_PHONE_DISPLAY}
                </span>
              </button>

              {/* Mobile Quick Call */}
              <button
                type="button"
                onClick={() => setLeadModalOpen(true)}
                className="sm:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-bira-red text-white text-xs font-semibold shadow-bira-glow active:scale-95 transition-transform"
              >
                <PhoneCall className="w-3.5 h-3.5" strokeWidth={2} />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-white transition-colors"
                aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Clean Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/[0.07] bg-[#0B0B0E] px-4 pt-3 pb-5 space-y-1.5 animate-fade-in">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3 px-3.5 rounded-xl text-sm font-medium text-zinc-200 hover:bg-white/[0.04]"
              >
                <span className="flex items-center gap-2">
                  {item.label}
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-bira-redLight bg-bira-red/15 border border-bira-red/30">
                      {item.badge}
                    </span>
                  )}
                </span>
                <ArrowUpRight className="w-4 h-4 text-zinc-500" />
              </Link>
            ))}

            <div className="pt-3 mt-2 border-t border-white/[0.06] px-3.5 space-y-2 text-xs text-zinc-400">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-bira-red flex-shrink-0" />
                <span>{BIRA_ADDRESS_SHORT}</span>
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-zinc-500">{BIRA_HOURS}</span>
                <Link
                  href="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1"
                >
                  <Lock className="w-3 h-3" /> Lojista
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <LeadCaptureModal
        isOpen={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
        intentType="compra_seminova"
        customTitle="Central Comercial Bira Motos"
        customSubtitle="Gere seu protocolo exclusivo BIRA e fale direto com nosso time em Belém."
      />
    </>
  );
}
