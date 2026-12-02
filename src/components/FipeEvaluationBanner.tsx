'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ArrowLeftRight, Sparkles } from 'lucide-react';
import { Motorcycle } from '@/types/motorcycle';
import { MOCK_MOTORCYCLES } from '@/lib/data/motorcycles';

interface FipeEvaluationBannerProps {
  motorcycles?: Motorcycle[];
  onOpenTradeModal: (prefill: {
    motorcycle?: Motorcycle | null;
    notes: string;
    intent: 'troca_moto';
  }) => void;
}

export default function FipeEvaluationBanner({
  motorcycles = MOCK_MOTORCYCLES,
  onOpenTradeModal,
}: FipeEvaluationBannerProps) {
  const availableList = useMemo(
    () => (motorcycles.length > 0 ? motorcycles : MOCK_MOTORCYCLES),
    [motorcycles]
  );

  const [selectedId, setSelectedId] = useState<string>(availableList[0]?.id || '');
  const [usedBikeValue, setUsedBikeValue] = useState<number>(11000);
  const [cashEntry, setCashEntry] = useState<number>(2000);
  const [months, setMonths] = useState<number>(48);

  const targetMoto = useMemo(
    () => availableList.find((m) => m.id === selectedId) || availableList[0],
    [availableList, selectedId]
  );

  const targetPrice = targetMoto
    ? targetMoto.promotional_price || targetMoto.price
    : 23800;

  const totalEntryCredit = usedBikeValue + cashEntry;
  const isCashbackTrade = totalEntryCredit > targetPrice;
  const cashbackAmount = isCashbackTrade ? totalEntryCredit - targetPrice : 0;
  const financedBalance = Math.max(0, targetPrice - totalEntryCredit);

  const monthlyRate = 0.0179;
  const estimatedInstallment =
    financedBalance > 0
      ? Math.round(
          (financedBalance * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
            (Math.pow(1 + monthlyRate, months) - 1)
        )
      : 0;

  const formatBRL = (val: number) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(val);

  const handleSendSimulation = () => {
    const summary = isCashbackTrade
      ? `Simulador Troca com Troco: Moto usada avaliada em aprox. ${formatBRL(
          usedBikeValue
        )}${
          cashEntry > 0 ? ` + ${formatBRL(cashEntry)}` : ''
        } como entrada na ${targetMoto?.title} (${formatBRL(
          targetPrice
        )}) -> Troco estimado: ${formatBRL(cashbackAmount)}.`
      : `Simulador Entrada + Troca: Moto usada aprox. ${formatBRL(
          usedBikeValue
        )} + ${formatBRL(cashEntry)} em dinheiro como entrada na ${
          targetMoto?.title
        } (${formatBRL(
          targetPrice
        )}) -> Saldo em ${months}x de aprox. ${formatBRL(estimatedInstallment)}.`;

    onOpenTradeModal({
      motorcycle: targetMoto || null,
      notes: summary,
      intent: 'troca_moto',
    });
  };

  return (
    <section className="my-10 sm:my-20">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl card-machined p-5 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 showroom-grid opacity-50"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Commercial Pitch */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-bira-redLight">
              <span className="w-4 sm:w-5 h-[2px] bg-bira-red flex-shrink-0" />
              <span>Troca Facilitada · Entrada na Troca & Troca com Troco</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-[-0.03em] text-white leading-[1.1]">
              A melhor avaliação na sua{' '}
              <span className="text-bira-red">moto usada como entrada.</span>
            </h2>

            <p className="text-[13px] sm:text-[15px] text-zinc-300 leading-relaxed">
              Quer trocar de moto sem dor de cabeça e com segurança? Na Bira Motos recebemos sua moto usada como{' '}
              <strong className="text-white">entrada na negociação</strong> de qualquer seminova do nosso pátio — inclusive na modalidade{' '}
              <strong className="text-white">Troca com Troco</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs text-zinc-200">
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-bira-red flex-shrink-0" strokeWidth={2.4} />
                Sua moto usada vale como entrada na hora
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-bira-red flex-shrink-0" strokeWidth={2.4} />
                Troca com troco direto em conta titular
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-bira-red flex-shrink-0" strokeWidth={2.4} />
                Quitação de financiamento em aberto
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-bira-red flex-shrink-0" strokeWidth={2.4} />
                Avaliação presencial em até 20 minutos
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/fipe-troca"
                className="h-11 px-5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-white font-semibold text-xs sm:text-[13px] transition-colors inline-flex items-center justify-center gap-2"
              >
                <ArrowLeftRight className="w-4 h-4 text-bira-red" />
                <span>Preencher ficha da minha moto</span>
              </Link>
            </div>
          </div>

          {/* Right Interactive Trade-In & Cashback Simulator */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#08080B]/95 border border-white/[0.1] p-4 sm:p-6 space-y-4 shadow-machined">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                <span className="text-[11px] sm:text-xs font-display font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                  <ArrowLeftRight className="w-4 h-4 text-bira-red flex-shrink-0" />
                  <span>Simulador de Entrada & Troca com Troco</span>
                </span>
                <span className="font-mono text-[10px] sm:text-[10.5px] text-zinc-400 flex-shrink-0">
                  Tempo real
                </span>
              </div>

              {/* Target Moto Selector */}
              <div>
                <label className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Escolha a seminova Bira desejada:
                </label>
                <select
                  value={targetMoto?.id || ''}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full h-11 px-3 py-2 bg-[#111116] border border-white/[0.1] focus:border-bira-red/60 rounded-xl text-xs sm:text-sm font-medium text-white focus:outline-none cursor-pointer"
                >
                  {availableList.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title} ({m.year_fab}/{m.year_model}) —{' '}
                      {formatBRL(m.promotional_price || m.price)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Used Bike Value Slider */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="text-zinc-400">Valor estimado da sua usada:</span>
                  <strong className="font-mono text-sm font-bold text-white flex-shrink-0">
                    {formatBRL(usedBikeValue)}
                  </strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={38000}
                  step={500}
                  value={usedBikeValue}
                  onChange={(e) => setUsedBikeValue(Number(e.target.value))}
                  aria-label="Valor estimado da moto usada"
                  className="w-full"
                />
              </div>

              {/* Extra Cash Entry Slider */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="text-zinc-400">Entrada adicional (dinheiro/PIX):</span>
                  <strong className="font-mono text-sm font-bold text-zinc-200 flex-shrink-0">
                    {formatBRL(cashEntry)}
                  </strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={15000}
                  step={500}
                  value={cashEntry}
                  onChange={(e) => setCashEntry(Number(e.target.value))}
                  aria-label="Entrada adicional em dinheiro"
                  className="w-full"
                />
              </div>

              {/* Term Selector */}
              {!isCashbackTrade && financedBalance > 0 && (
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-xs text-zinc-400">Prazo das parcelas:</span>
                  <div className="flex gap-1.5">
                    {[24, 36, 48].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold border transition-all ${
                          months === m
                            ? 'bg-white text-black border-white'
                            : 'bg-[#111116] text-zinc-400 border-white/[0.08] hover:text-white'
                        }`}
                      >
                        {m}x
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Dynamic Result Box */}
              {isCashbackTrade ? (
                <div className="p-3.5 sm:p-4 rounded-xl bg-emerald-950/35 border border-emerald-500/35 space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Modalidade Troca com Troco Bira Motos
                  </span>
                  <p className="text-lg sm:text-2xl font-display font-extrabold text-white">
                    Você sai de seminova + {formatBRL(cashbackAmount)} de troco!
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Sujeito à vistoria presencial da sua moto na Tv. Padre Eutíquio, 2375.
                  </p>
                </div>
              ) : financedBalance === 0 ? (
                <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.04] border border-white/[0.1] space-y-1">
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-emerald-400 font-semibold block">
                    Quitação Integral na Troca
                  </span>
                  <p className="text-lg sm:text-xl font-display font-bold text-white">
                    Sem parcelas — 100% coberto pela entrada!
                  </p>
                </div>
              ) : (
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#111116] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                  <div>
                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 block">
                      Saldo de {formatBRL(financedBalance)} em:
                    </span>
                    <span className="text-xl sm:text-2xl font-display font-extrabold tabular-nums text-white mt-0.5 block">
                      {months}x de {formatBRL(estimatedInstallment)}
                    </span>
                  </div>
                  <span className="text-[10.5px] text-zinc-500 sm:text-right sm:max-w-[120px] leading-tight">
                    Aprovação rápida por CPF na hora
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handleSendSimulation}
                className="w-full h-12 px-5 rounded-xl bg-bira-red hover:bg-bira-redDark active:scale-[0.99] text-white font-semibold text-xs sm:text-sm transition-all shadow-bira-glow flex items-center justify-center gap-2"
              >
                <span>Avaliar minha moto nesta troca</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
