'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  ShieldCheck,
  Check,
  Share2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowLeftRight,
  Gauge,
  Wrench,
  FileCheck2,
  Calendar,
} from 'lucide-react';
import { Motorcycle, LeadIntentType } from '@/types';
import { getMotorcycleById, FALLBACK_MOTO_IMAGE } from '@/lib/data/motorcycles';
import { captureUtmParams } from '@/lib/utmTracker';
import LeadCaptureModal from '@/components/LeadCaptureModal';

export default function MotoDetailPage() {
  const params = useParams();
  const motoId = params?.id as string;

  const [motorcycle, setMotorcycle] = useState<Motorcycle | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Lead Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalIntent, setModalIntent] = useState<LeadIntentType>('compra_seminova');
  const [modalNotes, setModalNotes] = useState('');
  const [defaultHasTradeIn, setDefaultHasTradeIn] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Financing Simulator State
  const [downPayment, setDownPayment] = useState<number>(4000);
  const [months, setMonths] = useState<number>(48);

  useEffect(() => {
    captureUtmParams();

    async function loadMoto() {
      if (!motoId) return;
      const data = await getMotorcycleById(motoId);
      if (data) {
        setMotorcycle(data);
        if (data.down_payment_suggested) {
          setDownPayment(data.down_payment_suggested);
        } else {
          setDownPayment(
            Math.round(((data.promotional_price || data.price) * 0.2) / 500) * 500
          );
        }
      }
      setLoading(false);
    }

    loadMoto();
  }, [motoId]);

  const formatBRL = (val: number) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(val);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 animate-pulse">
        <div className="h-9 w-36 bg-white/[0.05] rounded-lg" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 aspect-[16/10] bg-white/[0.04] rounded-2xl" />
          <div className="lg:col-span-5 h-96 bg-white/[0.04] rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!motorcycle) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Showroom Bira Motos Belém
        </span>
        <h2 className="text-2xl font-display font-bold text-white">
          Seminova não encontrada
        </h2>
        <p className="text-sm text-zinc-400 max-w-md">
          Esta motocicleta pode ter sido vendida recentemente. Confira as demais seminovas revisadas disponíveis no pátio.
        </p>
        <Link
          href="/#estoque"
          className="h-11 px-6 rounded-xl bg-bira-red hover:bg-bira-redDark text-white font-semibold text-sm inline-flex items-center justify-center transition-colors shadow-bira-glow"
        >
          Ver estoque de seminovas
        </Link>
      </div>
    );
  }

  const effectivePrice = motorcycle.promotional_price || motorcycle.price;
  const hasPromo = Boolean(
    motorcycle.promotional_price &&
      motorcycle.promotional_price < motorcycle.price
  );
  const isSold = motorcycle.status === 'vendido';

  // Indicative motorcycle financing calculation (~1.79% a.m.)
  const financedAmount = Math.max(0, effectivePrice - downPayment);
  const monthlyRate = 0.0179;
  const simulatedInstallment =
    financedAmount > 0
      ? Math.round(
          (financedAmount * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
            (Math.pow(1 + monthlyRate, months) - 1)
        )
      : 0;

  const images =
    motorcycle.images && motorcycle.images.length > 0
      ? motorcycle.images
      : [FALLBACK_MOTO_IMAGE];

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${motorcycle.title} — Bira Motos Belém`,
          url: window.location.href,
        });
        return;
      } catch {
        // fallback clipboard
      }
    }
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleOpenLead = (mode: 'compra' | 'simulacao' | 'troca') => {
    if (mode === 'simulacao') {
      setModalIntent('simulacao_financiamento');
      setModalTitle(`Aprovar simulação — ${motorcycle.model}`);
      setModalNotes(
        `Simulação no site: Entrada de ${formatBRL(downPayment)} + ${months}x de aprox. ${formatBRL(simulatedInstallment)}.`
      );
      setDefaultHasTradeIn(false);
    } else if (mode === 'troca') {
      setModalIntent('troca_moto');
      setModalTitle(`Dar minha moto na troca — ${motorcycle.model}`);
      setModalNotes(
        `Desejo avaliar minha moto usada na troca pela ${motorcycle.title}.`
      );
      setDefaultHasTradeIn(true);
    } else {
      setModalIntent('compra_seminova');
      setModalTitle(`Simular proposta — ${motorcycle.title}`);
      setModalNotes('');
      setDefaultHasTradeIn(false);
    }
    setIsModalOpen(true);
  };

  const specs = [
    { label: 'Cilindrada', value: `${motorcycle.displacement_cc} cc` },
    {
      label: 'Quilometragem Real',
      value: `${motorcycle.mileage.toLocaleString('pt-BR')} km`,
    },
    {
      label: 'Ano Fab / Mod',
      value: `${motorcycle.year_fab}/${motorcycle.year_model}`,
    },
    { label: 'Freios', value: motorcycle.braking_system },
    { label: 'Partida', value: motorcycle.starter_type },
    { label: 'Categoria', value: motorcycle.category },
    { label: 'Câmbio', value: motorcycle.transmission },
    { label: 'Refrigeração', value: motorcycle.cooling },
    { label: 'Combustível / Cor', value: `${motorcycle.fuel_type} · ${motorcycle.color}` },
  ];

  const trustSeals = [
    {
      icon: Gauge,
      title: `${motorcycle.mileage.toLocaleString('pt-BR')} km Reais`,
      desc: 'Quilometragem conferida e registrada em contrato',
    },
    {
      icon: Calendar,
      title: `Ano ${motorcycle.year_fab}/${motorcycle.year_model}`,
      desc: 'Documentação em dia pronta para transferência',
    },
    {
      icon: Wrench,
      title: 'Revisão Comprovada',
      desc: 'Inspeção completa na oficina antes da entrega',
    },
    {
      icon: ShieldCheck,
      title: 'Garantia de 90 Dias',
      desc: 'Motor e câmbio garantidos pela Bira Motos',
    },
    {
      icon: FileCheck2,
      title: 'Laudo Aprovado',
      desc: 'Procedência verificada: zero leilão ou sinistro',
    },
  ];

  return (
    <div className="min-h-screen py-6 sm:py-10 pb-28 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Navigation & Share */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/#estoque"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors h-9 px-3.5 rounded-lg bg-white/[0.04] border border-white/[0.08]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar às seminovas</span>
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white h-9 px-3.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? 'Link copiado!' : 'Compartilhar moto'}</span>
          </button>
        </div>

        {/* Main 12-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Gallery, 5 Trust Seals, Tech Specs & Features */}
          <div className="lg:col-span-7 space-y-6">
            {/* Stage Gallery */}
            <div className="space-y-3">
              <div className="relative rounded-2xl overflow-hidden bg-[#08080B] border border-white/[0.08] aspect-[16/10] shadow-machined">
                <img
                  src={images[activeImageIndex] || FALLBACK_MOTO_IMAGE}
                  alt={motorcycle.title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_MOTO_IMAGE;
                  }}
                  className="w-full h-full object-cover"
                />

                {/* Top Badges */}
                <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                  {motorcycle.is_promotion && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold bg-bira-red text-white shadow-bira-glow">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      Oferta Seminova
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-medium bg-black/80 backdrop-blur-md text-zinc-100 border border-white/15">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Laudo de Procedência Aprovado
                  </span>
                </div>

                {/* Image Counter */}
                <div className="absolute bottom-3.5 right-3.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/15 font-mono text-[11px] text-zinc-200">
                  {activeImageIndex + 1} / {images.length}
                </div>

                {/* Prev / Next Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((prev) =>
                          prev === 0 ? images.length - 1 : prev - 1
                        )
                      }
                      aria-label="Foto anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-black/90 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((prev) =>
                          prev === images.length - 1 ? 0 : prev + 1
                        )
                      }
                      aria-label="Próxima foto"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-black/90 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 border transition-all ${
                        activeImageIndex === idx
                          ? 'border-bira-red opacity-100 ring-1 ring-bira-red/50'
                          : 'border-white/[0.08] opacity-55 hover:opacity-85'
                      }`}
                    >
                      <img
                        src={img || FALLBACK_MOTO_IMAGE}
                        alt={`${motorcycle.title} foto ${idx + 1}`}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_MOTO_IMAGE;
                        }}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 5 Mandatory Seminova Confidence Seals */}
            <div className="card-machined rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-bira-redLight">
                  5 Selos de Confiança Seminova Bira Motos
                </span>
                <span className="text-[10.5px] font-mono text-zinc-500">
                  Grupo Bira · Desde 1978
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {trustSeals.map((seal) => {
                  const Icon = seal.icon;
                  return (
                    <div
                      key={seal.title}
                      className="p-3 rounded-xl bg-[#09090D] border border-white/[0.06] flex items-start gap-2.5"
                    >
                      <Icon className="w-4 h-4 text-bira-red flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-xs font-display font-semibold text-white block">
                          {seal.title}
                        </strong>
                        <span className="text-[11px] text-zinc-400 leading-tight block mt-0.5">
                          {seal.desc}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Technical Spec Grid */}
            <div className="card-machined rounded-2xl p-6 space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400 block">
                Ficha Técnica da Motocicleta
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-1">
                {specs.map((item) => (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-xl bg-[#09090D] border border-white/[0.05]"
                  >
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                      {item.label}
                    </span>
                    <strong className="text-xs sm:text-sm font-mono font-semibold text-zinc-100 mt-1 block truncate">
                      {item.value}
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment & Features Checklist */}
            <div className="card-machined rounded-2xl p-6 space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400 block">
                Diferenciais & Itens desta Seminova
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {motorcycle.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 text-[13px] text-zinc-200"
                  >
                    <Check
                      className="w-4 h-4 text-bira-red flex-shrink-0"
                      strokeWidth={2.4}
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Commercial Proposal & Financing Calculator */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <div className="card-machined rounded-2xl p-6 sm:p-7 space-y-5">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-bira-redLight block mb-1.5">
                  {motorcycle.brand} · {motorcycle.category} · {motorcycle.displacement_cc} cc
                </span>
                <h1 className="text-2xl sm:text-[28px] font-display font-extrabold tracking-[-0.025em] text-white leading-tight">
                  {motorcycle.title}
                </h1>
                <p className="text-xs font-mono text-zinc-400 mt-1.5">
                  Ano {motorcycle.year_fab}/{motorcycle.year_model} ·{' '}
                  <strong className="text-white">
                    {motorcycle.mileage.toLocaleString('pt-BR')} km reais
                  </strong>{' '}
                  · Cor {motorcycle.color}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.07]">
                {hasPromo && (
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-zinc-500 line-through">
                      De {formatBRL(motorcycle.price)}
                    </span>
                    <span className="text-[10.5px] font-mono font-semibold text-bira-redLight bg-bira-red/15 border border-bira-red/30 px-1.5 py-0.5 rounded">
                      Economia de {formatBRL(motorcycle.price - effectivePrice)}
                    </span>
                  </div>
                )}

                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-3xl sm:text-[36px] font-display font-extrabold tracking-[-0.03em] tabular-nums text-white leading-none">
                    {formatBRL(effectivePrice)}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">
                    À vista ou financiada
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  disabled={isSold}
                  onClick={() => handleOpenLead('compra')}
                  className="w-full h-12 px-6 rounded-xl bg-bira-red hover:bg-bira-redDark active:scale-[0.99] text-white font-semibold text-sm transition-all shadow-bira-glow flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  <span>
                    {isSold ? 'Seminova vendida' : 'Simular proposta no WhatsApp'}
                  </span>
                  {!isSold && <ArrowRight className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  disabled={isSold}
                  onClick={() => handleOpenLead('troca')}
                  className="w-full h-11 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] text-zinc-200 hover:text-white font-medium text-xs sm:text-[13px] transition-colors flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5 text-bira-red" />
                  <span>Dar minha moto usada na troca</span>
                </button>
              </div>
            </div>

            {/* Interactive Financing Calculator */}
            <div className="card-machined rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-bira-redLight">
                  Simulador de Financiamento
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  Cálculo na hora
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-zinc-400">
                    Entrada (ou valor da sua usada):
                  </span>
                  <strong className="text-base font-mono font-bold tabular-nums text-white">
                    {formatBRL(downPayment)}
                  </strong>
                </div>

                <input
                  type="range"
                  min={1000}
                  max={Math.round(effectivePrice * 0.85)}
                  step={500}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  aria-label="Valor da entrada"
                  className="w-full"
                />

                <div className="grid grid-cols-3 gap-2 pt-0.5">
                  {[
                    { label: '20% entrada', ratio: 0.2 },
                    { label: '35% entrada', ratio: 0.35 },
                    { label: '50% entrada', ratio: 0.5 },
                  ].map((preset) => {
                    const presetVal =
                      Math.round((effectivePrice * preset.ratio) / 500) * 500;
                    const isClose = Math.abs(downPayment - presetVal) < 600;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setDownPayment(presetVal)}
                        className={`py-1.5 rounded-lg text-[11px] font-mono transition-colors border ${
                          isClose
                            ? 'bg-bira-red/20 text-white border-bira-red font-semibold'
                            : 'bg-[#09090D] text-zinc-400 border-white/[0.06] hover:text-zinc-200'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs text-zinc-400 block">
                  Prazo do financiamento:
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {[12, 24, 36, 48].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonths(m)}
                      className={`h-9 rounded-lg text-xs font-mono font-medium border transition-all ${
                        months === m
                          ? 'bg-white text-black border-white font-bold'
                          : 'bg-[#09090D] text-zinc-400 border-white/[0.07] hover:text-white'
                      }`}
                    >
                      {m}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#09090D] border border-white/[0.07] flex items-center justify-between">
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Parcela estimada
                  </span>
                  <span className="text-xl sm:text-2xl font-display font-bold tabular-nums text-white mt-0.5 block">
                    {months}x de {formatBRL(simulatedInstallment)}
                  </span>
                </div>
                <span className="text-[10.5px] text-zinc-500 text-right max-w-[115px] leading-tight">
                  Sujeito à aprovação de crédito por CPF
                </span>
              </div>

              <button
                type="button"
                disabled={isSold}
                onClick={() => handleOpenLead('simulacao')}
                className="w-full h-11 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-white font-semibold text-xs sm:text-[13px] transition-colors"
              >
                Enviar esta simulação para o WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Conversion Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 glass-dock px-4 py-3 pb-safe">
        <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
          <div className="min-w-0">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400">
              {months}x {formatBRL(simulatedInstallment)}
            </span>
            <span className="block text-lg font-display font-bold tabular-nums text-white leading-tight">
              {formatBRL(effectivePrice)}
            </span>
          </div>

          <button
            type="button"
            disabled={isSold}
            onClick={() => handleOpenLead('compra')}
            className="h-11 px-5 rounded-xl bg-bira-red hover:bg-bira-redDark active:scale-95 text-white font-semibold text-[13px] shadow-bira-glow flex items-center gap-2 flex-shrink-0 transition-transform disabled:opacity-40"
          >
            <span>Simular proposta</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        motorcycle={motorcycle}
        intentType={modalIntent}
        customTitle={modalTitle}
        initialNotes={modalNotes}
        defaultHasTradeIn={defaultHasTradeIn}
      />
    </div>
  );
}
