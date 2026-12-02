'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bike, ArrowLeftRight, Compass, MessageSquareText } from 'lucide-react';
import LeadCaptureModal from './LeadCaptureModal';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [contactOpen, setContactOpen] = useState(false);

  if (
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/moto/') ||
    pathname?.startsWith('/veiculo/')
  ) {
    return null;
  }

  const navItems = [
    {
      label: 'Seminovas',
      href: '/#estoque',
      active: pathname === '/',
      icon: Bike,
    },
    {
      label: 'Dar na Troca',
      href: '/fipe-troca',
      active: pathname === '/fipe-troca',
      icon: ArrowLeftRight,
    },
    {
      label: 'Encomendar',
      href: '/encomenda',
      active: pathname === '/encomenda',
      icon: Compass,
    },
  ];

  return (
    <>
      <nav
        aria-label="Navegação rápida mobile"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 glass-dock pb-safe"
      >
        <div className="grid grid-cols-4 h-16 px-2 max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  item.active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <Icon
                    className={`w-5 h-5 ${item.active ? 'text-bira-red' : ''}`}
                    strokeWidth={item.active ? 2.2 : 1.8}
                  />
                </div>
                <span className="text-[10px] font-medium tracking-tight">
                  {item.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="flex flex-col items-center justify-center gap-1 text-zinc-200 active:scale-95 transition-transform"
          >
            <div className="w-8 h-6 rounded-full bg-bira-red/20 border border-bira-red/50 flex items-center justify-center text-bira-red">
              <MessageSquareText className="w-4 h-4" strokeWidth={2} />
            </div>
            <span className="text-[10px] font-semibold tracking-tight text-white">
              WhatsApp
            </span>
          </button>
        </div>
      </nav>

      <LeadCaptureModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        intentType="compra_seminova"
        customTitle="Atendimento Bira Motos Belém"
        customSubtitle="Gere seu protocolo BIRA e fale direto com nosso consultor no WhatsApp."
      />
    </>
  );
}
