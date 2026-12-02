'use client';

import React from 'react';
import { Search, X, ArrowUpDown, RotateCcw, Flame, ChevronDown } from 'lucide-react';
import {
  DisplacementRangeFilter,
  MotorcycleCategory,
  MotorcycleSortOption,
} from '@/types/motorcycle';

interface HeroSearchProps {
  selectedBrand: string;
  setSelectedBrand: (b: string) => void;
  selectedCategory: MotorcycleCategory | '';
  setSelectedCategory: (c: MotorcycleCategory | '') => void;
  displacementRange: DisplacementRangeFilter;
  setDisplacementRange: (d: DisplacementRangeFilter) => void;
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  onlyPromotion: boolean;
  setOnlyPromotion: (v: boolean) => void;
  sortBy: MotorcycleSortOption;
  setSortBy: (s: MotorcycleSortOption) => void;
  availableBrands: string[];
  totalResults: number;
}

const CATEGORIES: { id: MotorcycleCategory | ''; label: string }[] = [
  { id: '', label: 'Todas Categorias' },
  { id: 'Scooter', label: 'Scooter' },
  { id: 'Street', label: 'Street' },
  { id: 'Trail', label: 'Trail' },
  { id: 'Naked', label: 'Naked' },
  { id: 'Custom', label: 'Custom' },
  { id: 'Esportiva', label: 'Esportiva' },
];

const DISPLACEMENT_RANGES: { id: DisplacementRangeFilter; label: string }[] = [
  { id: '', label: 'Qualquer cilindrada' },
  { id: 'ate-160', label: 'Até 160cc (Econômicas)' },
  { id: '250-400', label: '250cc a 400cc (Médias)' },
  { id: '500-plus', label: '500cc+ (Alta cilindrada)' },
];

export default function HeroSearch({
  selectedBrand,
  setSelectedBrand,
  selectedCategory,
  setSelectedCategory,
  displacementRange,
  setDisplacementRange,
  searchTerm,
  setSearchTerm,
  onlyPromotion,
  setOnlyPromotion,
  sortBy,
  setSortBy,
  availableBrands,
  totalResults,
}: HeroSearchProps) {
  const hasActiveFilters = Boolean(
    selectedBrand ||
      selectedCategory ||
      displacementRange ||
      searchTerm ||
      onlyPromotion
  );

  const handleReset = () => {
    setSelectedBrand('');
    setSelectedCategory('');
    setDisplacementRange('');
    setSearchTerm('');
    setOnlyPromotion(false);
  };

  return (
    <section className="relative pt-6 pb-9 sm:pt-14 sm:pb-16 overflow-hidden border-b border-white/[0.06]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 showroom-grid" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 showroom-spotlight" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Bira Motos Hero */}
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.13em] sm:tracking-[0.15em] text-zinc-300">
            <span className="w-4 sm:w-5 h-[2px] bg-bira-red flex-shrink-0" />
            <span className="leading-snug">
              Grupo Bira · Desde 1978 · Tv. Padre Eutíquio, 2375 — Belém/PA
            </span>
          </div>

          <h1 className="text-[28px] sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] text-white font-display leading-[1.08]">
            Confiança que atravessa gerações,{' '}
            <span className="text-bira-red">agora em duas rodas.</span>
          </h1>

          <p className="text-[13.5px] sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
            Showroom especializado <strong className="text-white">100% em motos seminovas selecionadas</strong> em Belém.
            Quilometragem real comprovada, revisão mecânica completa, financiamento facilitado e{' '}
            <span className="text-white font-semibold border-b border-bira-red/60 pb-0.5">
              a melhor avaliação na sua moto usada de entrada
            </span>
            .
          </p>
        </div>

        {/* Dynamic Motorcycle Search & Filter Console */}
        <div className="mt-6 sm:mt-10 card-machined rounded-2xl p-3 sm:p-5 space-y-3.5 sm:space-y-4">
          {/* Top Row: Instant Search + Sort Selector */}
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.8}
              />
              <input
                type="text"
                placeholder="Buscar seminova (ex: CG 160, Fazer, PCX, XRE, MT-03)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-11 sm:h-12 pl-10 pr-10 bg-[#070709] border border-white/[0.09] hover:border-white/[0.16] focus:border-bira-red/60 rounded-xl text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Limpar busca"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-zinc-400 hover:text-white bg-white/[0.05]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Selector (Vertically centered across mobile & desktop) */}
            <div className="relative sm:w-56 flex items-center">
              <ArrowUpDown
                className="w-3.5 h-3.5 text-bira-red absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10"
                strokeWidth={1.9}
              />
              <select
                aria-label="Ordenar motocicletas"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as MotorcycleSortOption)}
                className="w-full h-11 sm:h-12 pl-9 pr-9 py-2 bg-[#070709] border border-white/[0.09] hover:border-white/[0.16] focus:border-bira-red/60 rounded-xl text-sm sm:text-[13px] font-medium text-zinc-200 focus:outline-none appearance-none cursor-pointer transition-colors"
              >
                <option value="destaques">Ordenar: Destaques Bira</option>
                <option value="menor-preco">Menor preço</option>
                <option value="menor-km">Menor km rodado</option>
                <option value="mais-novas">Ano mais recente</option>
                <option value="maior-preco">Maior preço</option>
              </select>
              <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Middle Row: Category Chips + Brand Pills + Promotional Filter */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id || 'all-cat'}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(active && cat.id !== '' ? '' : cat.id)
                  }
                  className={`h-8 px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                    active
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'bg-[#0A0A0D] text-zinc-300 border border-white/[0.07] hover:text-white hover:border-white/[0.16]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}

            <span className="h-4 w-px bg-white/[0.1] flex-shrink-0 mx-0.5" />

            <button
              type="button"
              onClick={() => setOnlyPromotion(!onlyPromotion)}
              className={`h-8 px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 flex-shrink-0 ${
                onlyPromotion
                  ? 'bg-bira-red text-white font-semibold shadow-bira-glow'
                  : 'bg-[#0A0A0D] text-zinc-200 border border-white/[0.08] hover:border-bira-red/50'
              }`}
            >
              <Flame
                className={`w-3.5 h-3.5 ${
                  onlyPromotion ? 'text-white' : 'text-bira-red'
                }`}
              />
              <span>Ofertas Bira</span>
            </button>

            {availableBrands.map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(active ? '' : brand)}
                  className={`h-8 px-3 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                    active
                      ? 'bg-bira-red/20 text-white border border-bira-red font-semibold'
                      : 'bg-[#0A0A0D] text-zinc-400 border border-white/[0.07] hover:text-zinc-200'
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>

          {/* Bottom Row: Displacement (Cilindrada) Quick Filters + Result Counter */}
          <div className="pt-3 border-t border-white/[0.06] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-1 px-1">
              <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-500 mr-1 flex-shrink-0">
                Cilindrada:
              </span>
              {DISPLACEMENT_RANGES.map((range) => {
                const active = displacementRange === range.id;
                return (
                  <button
                    key={range.id || 'all-cc'}
                    type="button"
                    onClick={() =>
                      setDisplacementRange(
                        active && range.id !== '' ? '' : range.id
                      )
                    }
                    className={`h-7 px-3 rounded-md text-[11.5px] whitespace-nowrap transition-all flex-shrink-0 ${
                      active
                        ? 'bg-bira-red text-white font-semibold shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200 bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.05]'
                    }`}
                  >
                    {range.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-4 text-xs">
              <span className="text-zinc-400 font-mono text-[11px]">
                <strong className="text-white font-semibold">{totalResults}</strong>{' '}
                {totalResults === 1
                  ? 'moto seminova disponível'
                  : 'motos seminovas no pátio'}
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-bira-redLight hover:text-white font-medium transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Limpar filtros</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
