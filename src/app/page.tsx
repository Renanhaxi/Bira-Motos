'use client';

import React, { useState, useEffect, useMemo } from 'react';
import BlackFridayTicker from '@/components/BlackFridayTicker';
import HeroSearch from '@/components/HeroSearch';
import VehicleCard from '@/components/VehicleCard';
import LeadCaptureModal from '@/components/LeadCaptureModal';
import FipeEvaluationBanner from '@/components/FipeEvaluationBanner';
import CustomOrderSection from '@/components/CustomOrderSection';
import TrustBadges from '@/components/TrustBadges';
import LocationMap from '@/components/LocationMap';
import {
  Motorcycle,
  MotorcycleCategory,
  DisplacementRangeFilter,
  MotorcycleSortOption,
  LeadIntentType,
} from '@/types';
import { getMotorcycles, applyMotorcycleFilters } from '@/lib/data/motorcycles';
import { captureUtmParams } from '@/lib/utmTracker';
import { SearchX, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [motorcycles, setMotorcycles] = useState<Motorcycle[]>([]);
  const [loading, setLoading] = useState(true);

  // Motorcycle Filters & Sorting
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MotorcycleCategory | ''>('');
  const [displacementRange, setDisplacementRange] =
    useState<DisplacementRangeFilter>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [onlyPromotion, setOnlyPromotion] = useState(false);
  const [sortBy, setSortBy] = useState<MotorcycleSortOption>('destaques');

  // Lead Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMoto, setActiveMoto] = useState<Motorcycle | null>(null);
  const [modalIntentType, setModalIntentType] =
    useState<LeadIntentType>('compra_seminova');
  const [customModalTitle, setCustomModalTitle] = useState<string | undefined>();
  const [customModalSubtitle, setCustomModalSubtitle] = useState<string | undefined>();
  const [modalInitialNotes, setModalInitialNotes] = useState<string>('');
  const [defaultHasTradeIn, setDefaultHasTradeIn] = useState<boolean>(false);

  useEffect(() => {
    captureUtmParams();

    async function loadInventory() {
      try {
        const data = await getMotorcycles();
        setMotorcycles(data);
      } catch (err) {
        console.error('Erro ao carregar motos seminovas:', err);
      } finally {
        setLoading(false);
      }
    }

    loadInventory();
  }, []);

  const availableBrands = useMemo(() => {
    const set = new Set(motorcycles.map((m) => m.brand));
    return Array.from(set).sort();
  }, [motorcycles]);

  const filteredMotorcycles = useMemo(
    () =>
      applyMotorcycleFilters(motorcycles, {
        brand: selectedBrand,
        category: selectedCategory,
        displacementRange,
        search: searchTerm,
        onlyPromotion,
        sortBy,
      }),
    [
      motorcycles,
      selectedBrand,
      selectedCategory,
      displacementRange,
      searchTerm,
      onlyPromotion,
      sortBy,
    ]
  );

  const handleOpenMotoModal = (moto: Motorcycle) => {
    setActiveMoto(moto);
    setModalIntentType('compra_seminova');
    setCustomModalTitle(`Simular proposta — ${moto.model}`);
    setCustomModalSubtitle(
      'Informe seus dados e se possui moto na troca para abrir o atendimento imediato no WhatsApp.'
    );
    setModalInitialNotes('');
    setDefaultHasTradeIn(false);
    setIsModalOpen(true);
  };

  const handleOpenTradeModal = (prefill: {
    motorcycle?: Motorcycle | null;
    notes: string;
    intent: 'troca_moto';
  }) => {
    setActiveMoto(prefill.motorcycle || null);
    setModalIntentType('troca_moto');
    setCustomModalTitle('Avaliar minha moto como entrada');
    setCustomModalSubtitle(
      'Informe qual moto você tem hoje para aplicarmos como entrada na troca com protocolo BIRA.'
    );
    setModalInitialNotes(prefill.notes);
    setDefaultHasTradeIn(true);
    setIsModalOpen(true);
  };

  const handleOpenOrderModal = (prefilledNote?: string) => {
    setActiveMoto(null);
    setModalIntentType('encomenda_moto');
    setCustomModalTitle('Encomendar moto seminova');
    setCustomModalSubtitle(
      'Nossa curadoria localiza a moto seminova ideal com revisão comprovada e garantia de 90 dias.'
    );
    setModalInitialNotes(prefilledNote || '');
    setDefaultHasTradeIn(false);
    setIsModalOpen(true);
  };

  const handleOpenTrocaCard = () => {
    handleOpenTradeModal({
      motorcycle: null,
      notes: 'Desejo avaliar minha moto usada como entrada na troca por outra seminova.',
      intent: 'troca_moto',
    });
  };

  return (
    <div className="min-h-screen">
      {/* Top Institutional Ticker */}
      <BlackFridayTicker />

      {/* Showroom Hero & Dynamic Motorcycle Filters */}
      <HeroSearch
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        displacementRange={displacementRange}
        setDisplacementRange={setDisplacementRange}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onlyPromotion={onlyPromotion}
        setOnlyPromotion={setOnlyPromotion}
        sortBy={sortBy}
        setSortBy={setSortBy}
        availableBrands={availableBrands}
        totalResults={filteredMotorcycles.length}
      />

      {/* 4 Seminova Provenance Pillars */}
      <TrustBadges />

      {/* Main Motorcycle Inventory Section */}
      <section
        id="estoque"
        className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-3 mb-6 sm:mb-8">
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-bira-redLight block">
              100% Motos Seminovas Revisadas
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-[-0.025em] text-white">
              Estoque disponível em Belém
            </h2>
          </div>

          <p className="text-xs font-mono text-zinc-400">
            Exibindo{' '}
            <span className="text-white font-semibold">
              {filteredMotorcycles.length}
            </span>{' '}
            de <span className="text-zinc-300">{motorcycles.length}</span> seminovas no pátio
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="rounded-2xl card-machined overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] bg-white/[0.04]" />
                <div className="p-5 space-y-4">
                  <div className="h-3 w-24 bg-white/[0.06] rounded" />
                  <div className="h-5 w-3/4 bg-white/[0.08] rounded" />
                  <div className="h-14 w-full bg-white/[0.04] rounded-xl" />
                  <div className="h-7 w-1/2 bg-white/[0.08] rounded" />
                  <div className="h-11 w-full bg-white/[0.06] rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredMotorcycles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredMotorcycles.map((moto) => (
              <VehicleCard
                key={moto.id}
                motorcycle={moto}
                onOpenLeadModal={handleOpenMotoModal}
              />
            ))}
          </div>
        ) : (
          <div className="p-8 sm:p-14 text-center rounded-3xl card-machined space-y-4 max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mx-auto text-zinc-400">
              <SearchX className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-display font-semibold text-white">
                Nenhuma seminova corresponde aos filtros selecionados
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Nosso giro de estoque na Tv. Padre Eutíquio é diário! Encomende o modelo ou cilindrada desejada e avisamos assim que entrar no pátio.
              </p>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  handleOpenOrderModal(
                    searchTerm ? `Procuro moto seminova: ${searchTerm}` : ''
                  )
                }
                className="w-full sm:w-auto h-11 px-6 rounded-xl bg-bira-red hover:bg-bira-redDark text-white font-semibold text-xs sm:text-sm transition-all shadow-bira-glow inline-flex items-center justify-center gap-2"
              >
                <span>Encomendar este modelo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand('');
                  setSelectedCategory('');
                  setDisplacementRange('');
                  setSearchTerm('');
                  setOnlyPromotion(false);
                }}
                className="w-full sm:w-auto h-11 px-5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 text-xs sm:text-sm font-medium transition-colors"
              >
                Ver todas as seminovas
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Interactive Simulador de Entrada & Troca com Troco */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FipeEvaluationBanner
          motorcycles={motorcycles}
          onOpenTradeModal={handleOpenTradeModal}
        />
      </div>

      {/* Radar de Seminovas Sob Encomenda & Entrada na Troca */}
      <CustomOrderSection
        onOpenModal={handleOpenOrderModal}
        onOpenTrocaModal={handleOpenTrocaCard}
      />

      {/* Physical Store Location in Belém */}
      <LocationMap />

      {/* Proposal & Trade-In Modal */}
      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        motorcycle={activeMoto}
        intentType={modalIntentType}
        customTitle={customModalTitle}
        customSubtitle={customModalSubtitle}
        initialNotes={modalInitialNotes}
        defaultHasTradeIn={defaultHasTradeIn}
      />
    </div>
  );
}
