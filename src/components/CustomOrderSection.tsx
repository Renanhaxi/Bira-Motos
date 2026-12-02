'use client';

import React from 'react';
import Link from 'next/link';
import { Search, ShieldCheck, KeyRound, ArrowRight, ArrowLeftRight } from 'lucide-react';

interface CustomOrderSectionProps {
  onOpenModal: (prefilledNote?: string) => void;
  onOpenTrocaModal?: () => void;
}

const POPULAR_MOTO_HUNTS = [
  'Honda Sahara 300 Seminova',
  'Yamaha Lander 250 ABS',
  'Honda CB 300F Twister',
  'Yamaha NMAX 160 ABS',
  'Honda Bros 160 ESDD',
  'Royal Enfield Meteor 350',
];

export default function CustomOrderSection({
  onOpenModal,
  onOpenTrocaModal,
}: CustomOrderSectionProps) {
  const steps = [
    {
      step: '01',
      title: 'Pedido sob medida',
      desc: 'Informe o modelo, cilindrada, ano e faixa de valor que você procura em Belém.',
      icon: Search,
    },
    {
      step: '02',
      title: 'Vistoria mecânica & laudo',
      desc: 'Selecionamos apenas seminovas íntegras, sem leilão, com km real e revisão completa.',
      icon: ShieldCheck,
    },
    {
      step: '03',
      title: 'Conquista com garantia',
      desc: 'Você retira na loja ou recebe em casa com 90 dias de garantia de motor e câmbio.',
      icon: KeyRound,
    },
  ];

  return (
    <section className="py-14 sm:py-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-7 space-y-3.5">
            <div className="inline-flex items-center gap-2.5 text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.15em] text-bira-redLight">
              <span className="w-5 h-[2px] bg-bira-red" />
              <span>Radar de Seminovas · Bira Motos Belém</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-[-0.03em] text-white leading-[1.12]">
              Procurando outra moto seminova específica? Nós buscamos para você.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm text-zinc-400 leading-relaxed">
              Da scooter econômica para o dia a dia em Belém até trail ou naked de média e alta cilindrada: nossa curadoria encontra o exemplar ideal com procedência garantida pelo Grupo Bira.
            </p>
          </div>
        </div>

        {/* 3-Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="card-machined rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 sm:gap-6"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-bira-red/10 border border-bira-red/25 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-bira-red" strokeWidth={1.9} />
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-widest text-zinc-500">
                    PASSO {item.step}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-display font-semibold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Request Chips */}
        <div className="rounded-2xl bg-[#0B0B0F] border border-white/[0.07] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <span className="text-xs font-mono uppercase tracking-[0.12em] text-zinc-400 block">
              Seminovas mais pedidas em Belém — toque para encomendar:
            </span>
            <div className="flex flex-wrap gap-2">
              {POPULAR_MOTO_HUNTS.map((moto) => (
                <button
                  key={moto}
                  type="button"
                  onClick={() => onOpenModal(`Procuro seminova revisada: ${moto}`)}
                  className="px-3 py-1.5 rounded-lg bg-[#14141B] hover:bg-[#1E1E28] border border-white/[0.08] hover:border-bira-red/40 text-xs text-zinc-200 hover:text-white transition-all"
                >
                  {moto}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal()}
              className="h-11 px-6 rounded-xl bg-bira-red hover:bg-bira-redDark text-white font-semibold text-xs sm:text-sm transition-all shadow-bira-glow inline-flex items-center justify-center gap-2"
            >
              <span>Encomendar seminova</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/encomenda"
              className="h-11 px-5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-200 hover:text-white font-medium text-xs sm:text-sm transition-colors inline-flex items-center justify-center"
            >
              Ficha de encomenda
            </Link>
          </div>
        </div>

        {/* Trade-In Only Strip (No outright cash buying) */}
        {onOpenTrocaModal && (
          <div className="rounded-2xl card-machined p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-bira-red/12 border border-bira-red/30 flex items-center justify-center text-bira-redLight flex-shrink-0">
                <ArrowLeftRight className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-display font-semibold text-white tracking-tight">
                  Quer dar sua moto atual como entrada na troca por outra seminova?
                </h3>
                <p className="text-xs sm:text-[13.5px] text-zinc-400 max-w-2xl leading-relaxed">
                  Avaliamos sua moto usada como entrada imediata para você sair de seminova revisada e com 90 dias de garantia — com a solidez do Grupo Bira desde 1978.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenTrocaModal}
              className="h-11 px-5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-white font-semibold text-xs sm:text-[13px] whitespace-nowrap transition-colors flex-shrink-0"
            >
              Avaliar moto na troca
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
