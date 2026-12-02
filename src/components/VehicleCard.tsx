'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Gauge,
  Zap,
  Disc,
  Check,
} from 'lucide-react';
import { Motorcycle } from '@/types/motorcycle';
import { FALLBACK_MOTO_IMAGE } from '@/lib/data/motorcycles';

interface VehicleCardProps {
  motorcycle: Motorcycle;
  onOpenLeadModal: (motorcycle: Motorcycle) => void;
}

export default function VehicleCard({
  motorcycle,
  onOpenLeadModal,
}: VehicleCardProps) {
  const [imgIndex, setImgIndex] = useState(0);

  const isReserved = motorcycle.status === 'reservado';
  const isSold = motorcycle.status === 'vendido';
  const hasPromo = Boolean(
    motorcycle.promotional_price &&
      motorcycle.promotional_price < motorcycle.price
  );

  const effectivePrice = hasPromo
    ? motorcycle.promotional_price!
    : motorcycle.price;
  const discountAmount = hasPromo
    ? motorcycle.price - motorcycle.promotional_price!
    : 0;

  const formatBRL = (val: number) =>
    new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(val);

  const images =
    motorcycle.images && motorcycle.images.length > 0
      ? motorcycle.images
      : [FALLBACK_MOTO_IMAGE];

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const detailHref = `/moto/${motorcycle.id}`;

  return (
    <article className="group card-machined-interactive rounded-2xl overflow-hidden flex flex-col">
      {/* Photo Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08080B]">
        <Link href={detailHref} className="block w-full h-full">
          <img
            src={images[imgIndex] || FALLBACK_MOTO_IMAGE}
            alt={motorcycle.title}
            loading="lazy"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src !== FALLBACK_MOTO_IMAGE) {
                target.src = FALLBACK_MOTO_IMAGE;
              }
            }}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
        </Link>

        {/* Top-Left Status / Campaign Pill */}
        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5">
          {isSold ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-semibold tracking-wide bg-black/85 backdrop-blur-md text-zinc-300 border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
              Vendida
            </span>
          ) : isReserved ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-semibold tracking-wide bg-black/85 backdrop-blur-md text-bira-amberLight border border-bira-amber/35">
              <span className="w-1.5 h-1.5 rounded-full bg-bira-amber" />
              Reservada
            </span>
          ) : motorcycle.is_promotion ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-semibold tracking-wide bg-bira-red text-white shadow-bira-glow">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Oferta Seminova
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-medium tracking-wide bg-black/80 backdrop-blur-md text-zinc-100 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-bira-red" />
              Seminova Selecionada
            </span>
          )}
        </div>

        {/* Top-Right Provenance Seal */}
        <div className="pointer-events-none absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10.5px] font-medium bg-black/80 backdrop-blur-md text-zinc-100 border border-white/15">
            <ShieldCheck className="w-3 h-3 text-emerald-400" strokeWidth={2.1} />
            <span>Laudo Aprovado</span>
          </span>
        </div>

        {/* Bottom-Left Highlighted Real Year + Real Mileage Pill */}
        <div className="pointer-events-none absolute bottom-4 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
          <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-white/15 text-white font-semibold">
            {motorcycle.year_fab}/{motorcycle.year_model}
          </span>
          <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-bira-red/40 text-white font-semibold">
            {motorcycle.mileage.toLocaleString('pt-BR')} km reais
          </span>
        </div>

        {/* Multi-Photo Navigation Controls */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label="Foto anterior"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-black/90 backdrop-blur-sm border border-white/15 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              aria-label="Próxima foto"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-black/90 backdrop-blur-sm border border-white/15 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="pointer-events-none absolute bottom-1.5 inset-x-3 flex items-center gap-1.5">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-[2px] flex-1 rounded-full transition-all ${
                    idx === imgIndex ? 'bg-bira-red' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {/* Eyebrow + Title */}
          <div>
            <div className="flex items-center justify-between text-[11px] mb-1 gap-2">
              <span className="font-mono uppercase tracking-[0.12em] text-bira-redLight font-semibold">
                {motorcycle.brand} · {motorcycle.category}
              </span>
              <span className="text-zinc-400 text-[11px] truncate">
                {motorcycle.color}
              </span>
            </div>

            <Link href={detailHref} className="block group/title">
              <h3 className="text-[18px] font-display font-bold tracking-[-0.02em] text-white group-hover/title:text-bira-redLight transition-colors leading-snug line-clamp-1">
                {motorcycle.title}
              </h3>
            </Link>
          </div>

          {/* 4 Motorcycle Attributes Grid: Cilindrada, Km, Freios, Partida */}
          <div className="grid grid-cols-2 gap-1.5 p-2.5 rounded-xl bg-[#09090C] border border-white/[0.06] text-[11.5px]">
            <div className="flex items-center gap-1.5 text-zinc-200 font-mono">
              <Gauge className="w-3.5 h-3.5 text-bira-red flex-shrink-0" />
              <span className="font-semibold">{motorcycle.displacement_cc} cc</span>
            </div>

            <div className="flex items-center gap-1.5 text-zinc-200 font-mono">
              <Disc className="w-3.5 h-3.5 text-bira-silver flex-shrink-0" />
              <span className="truncate">Freio {motorcycle.braking_system}</span>
            </div>

            <div className="flex items-center gap-1.5 text-zinc-300 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0 ml-1" />
              <span>{motorcycle.mileage.toLocaleString('pt-BR')} km</span>
            </div>

            <div className="flex items-center gap-1.5 text-zinc-300">
              <Zap className="w-3.5 h-3.5 text-bira-amber flex-shrink-0" />
              <span className="truncate">Partida {motorcycle.starter_type}</span>
            </div>
          </div>

          {/* Seminova Confidence Seals */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1 text-zinc-300">
              <Check className="w-3 h-3 text-emerald-400" strokeWidth={2.4} />
              Revisada
            </span>
            <span className="inline-flex items-center gap-1 text-zinc-300">
              <Check className="w-3 h-3 text-emerald-400" strokeWidth={2.4} />
              Garantia 90 dias Motor/Câmbio
            </span>
          </div>
        </div>

        {/* Pricing & Conversion Block */}
        <div className="space-y-4 pt-1 border-t border-white/[0.05]">
          <div>
            {hasPromo ? (
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-mono tabular-nums text-zinc-500 line-through">
                  {formatBRL(motorcycle.price)}
                </span>
                <span className="text-[10.5px] font-mono font-semibold text-bira-redLight bg-bira-red/15 border border-bira-red/30 px-1.5 py-0.5 rounded">
                  -{formatBRL(discountAmount)}
                </span>
              </div>
            ) : (
              <div className="h-4" />
            )}

            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[25px] font-display font-extrabold tracking-[-0.025em] tabular-nums text-white leading-none">
                {formatBRL(effectivePrice)}
              </span>
              <span className="text-[10.5px] font-mono text-zinc-500 uppercase">
                À vista ou financiada
              </span>
            </div>

            {motorcycle.installment_suggested && (
              <p className="text-[12px] text-zinc-400 mt-1.5">
                Sugestão:{' '}
                <span className="text-white font-semibold font-mono">
                  {motorcycle.installment_suggested}
                </span>
                {motorcycle.down_payment_suggested
                  ? ` (+ entrada ${formatBRL(motorcycle.down_payment_suggested)})`
                  : ''}
              </p>
            )}
          </div>

          {/* Dual Action Row */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenLeadModal(motorcycle)}
              disabled={isSold}
              className="flex-1 h-11 px-4 rounded-xl bg-bira-red hover:bg-bira-redDark active:scale-[0.99] text-white text-[13px] font-semibold transition-all shadow-bira-glow disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center"
            >
              {isSold ? 'Seminova vendida' : 'Simular proposta'}
            </button>

            <Link
              href={detailHref}
              aria-label={`Ver ficha técnica de ${motorcycle.title}`}
              className="h-11 px-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] hover:border-white/[0.18] text-zinc-200 hover:text-white text-[13px] font-medium transition-all flex items-center justify-center gap-1"
            >
              <span>Ficha</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
