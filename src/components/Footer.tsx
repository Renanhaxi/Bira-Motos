'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Instagram, MapPin, ShieldCheck, Lock, AlertTriangle } from 'lucide-react';
import BiraLogo from './BiraLogo';
import LeadCaptureModal from './LeadCaptureModal';
import {
  BIRA_ADDRESS_SHORT,
  BIRA_CEP,
  BIRA_INSTAGRAM_HANDLE,
  BIRA_INSTAGRAM_URL,
  BIRA_PHONE_DISPLAY,
} from '@/lib/whatsapp';

export default function Footer() {
  const pathname = usePathname();
  const [leadModalOpen, setLeadModalOpen] = useState(false);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <footer className="bg-[#050507] border-t border-white/[0.06] text-zinc-400 text-xs pt-14 pb-24 lg:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Official Anti-Fraud Security Banner (from @biramotosbelem pinned notice) */}
          <div className="mb-12 p-4 sm:p-5 rounded-2xl bg-bira-red/10 border border-bira-red/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-bira-amber flex-shrink-0 mt-0.5 sm:mt-0" />
              <p className="text-xs text-zinc-200 leading-relaxed">
                <strong className="text-white uppercase tracking-wide font-mono text-[11px] mr-2">
                  Comunicado Oficial Bira Motos:
                </strong>
                Não realizamos transações via PIX ou transferências para contas de pessoas físicas ou vendedores. Negocie sempre pelos nossos canais oficiais.
              </p>
            </div>
            <span className="font-mono text-[11px] text-white font-semibold whitespace-nowrap">
              Central: {BIRA_PHONE_DISPLAY}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand & Grupo Bira Heritage */}
            <div className="lg:col-span-5 space-y-4">
              <Link href="/" className="inline-block">
                <BiraLogo size="md" />
              </Link>

              <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed max-w-md">
                Empresa do <strong className="text-zinc-200">Grupo Bira</strong>, desde 1978 no ramo automotivo em Belém do Pará. Confiança que atravessa gerações, agora em duas rodas — 100% motos seminovas selecionadas, revisadas e com garantia real.
              </p>

              <div className="pt-1 space-y-1 text-[11px] font-mono text-zinc-500">
                <p>Bira Motos Belém · Grupo Bira</p>
                <p>Seminovas Revisadas · Compra · Venda · Troca · Financiamento</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-[11px] font-mono font-semibold text-zinc-200 uppercase tracking-[0.14em]">
                Showroom
              </h4>
              <ul className="space-y-2.5 text-[13px]">
                <li>
                  <Link href="/#estoque" className="hover:text-white transition-colors">
                    Estoque de Seminovas
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fipe-troca"
                    className="text-bira-redLight hover:text-white transition-colors font-medium"
                  >
                    Avaliar Minha Moto
                  </Link>
                </li>
                <li>
                  <Link href="/encomenda" className="hover:text-white transition-colors">
                    Encomenda Sob Medida
                  </Link>
                </li>
                <li>
                  <Link href="/#localizacao" className="hover:text-white transition-colors">
                    Nossa Loja em Belém
                  </Link>
                </li>
              </ul>
            </div>

            {/* Seminova Guarantees */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-[11px] font-mono font-semibold text-zinc-200 uppercase tracking-[0.14em]">
                Padrão Bira Motos
              </h4>
              <ul className="space-y-2.5 text-[12.5px] text-zinc-400">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-bira-red flex-shrink-0" />
                  <span>Quilometragem Real</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-bira-red flex-shrink-0" />
                  <span>Garantia 90 Dias</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-bira-red flex-shrink-0" />
                  <span>Revisão Comprovada</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-bira-red flex-shrink-0" />
                  <span>Laudo Aprovado</span>
                </li>
              </ul>
            </div>

            {/* Official Contact Channels */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-[11px] font-mono font-semibold text-zinc-200 uppercase tracking-[0.14em]">
                Canais Oficiais
              </h4>
              <div className="space-y-2.5 text-[13px]">
                <button
                  type="button"
                  onClick={() => setLeadModalOpen(true)}
                  className="flex items-center gap-2 text-white hover:text-bira-redLight font-mono font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-bira-red" />
                  <span>{BIRA_PHONE_DISPLAY}</span>
                </button>

                <a
                  href={BIRA_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-bira-red" />
                  <span>{BIRA_INSTAGRAM_HANDLE}</span>
                </a>

                <p className="flex items-start gap-2 text-zinc-500 pt-1 text-xs leading-relaxed">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mt-0.5" />
                  <span>
                    {BIRA_ADDRESS_SHORT} · {BIRA_CEP}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
            <p>
              © {new Date().getFullYear()} Bira Motos Belém — Grupo Bira (Desde 1978). Todos os direitos reservados.
            </p>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Acesso Administrativo</span>
            </Link>
          </div>
        </div>
      </footer>

      <LeadCaptureModal
        isOpen={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
        intentType="compra_seminova"
        customTitle="Central de Atendimento Bira Motos"
        customSubtitle="Identifique-se para falar direto no WhatsApp oficial da loja em Belém."
      />
    </>
  );
}
