'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  ArrowRight,
  Check,
  Loader2,
  AlertCircle,
  ArrowLeftRight,
} from 'lucide-react';
import { Motorcycle, LeadIntentType } from '@/types';
import { getStoredUtmParams } from '@/lib/utmTracker';
import { submitLead } from '@/lib/data/leads';
import { FALLBACK_MOTO_IMAGE } from '@/lib/data/motorcycles';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  motorcycle?: Motorcycle | null;
  intentType?: LeadIntentType;
  customTitle?: string;
  customSubtitle?: string;
  initialNotes?: string;
  defaultHasTradeIn?: boolean;
}

export default function LeadCaptureModal({
  isOpen,
  onClose,
  motorcycle,
  intentType = 'compra_seminova',
  customTitle,
  customSubtitle,
  initialNotes = '',
  defaultHasTradeIn = false,
}: LeadCaptureModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [hasTradeIn, setHasTradeIn] = useState<boolean>(defaultHasTradeIn);
  const [tradeInModel, setTradeInModel] = useState('');
  const [tradeInYear, setTradeInYear] = useState('');
  const [tradeInMileage, setTradeInMileage] = useState('');
  const [notes, setNotes] = useState(initialNotes);

  const [loading, setLoading] = useState(false);
  const [leadCode, setLeadCode] = useState<string | null>(null);
  const [whatsAppUrl, setWhatsAppUrl] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setLeadCode(null);
      setWhatsAppUrl('');
      setErrorMessage('');
      setNotes(initialNotes || '');
      setHasTradeIn(defaultHasTradeIn || intentType === 'troca_moto');
    }
  }, [isOpen, initialNotes, defaultHasTradeIn, intentType]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    }
    setPhone(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Informe seu nome para gerar o protocolo Bira Motos.');
      return;
    }
    const rawDigits = phone.replace(/\D/g, '');
    if (rawDigits.length < 10) {
      setErrorMessage('Informe um número de WhatsApp válido com DDD.');
      return;
    }
    if (hasTradeIn && !tradeInModel.trim()) {
      setErrorMessage('Informe a marca/modelo da sua moto para avaliação na troca.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      const utms = getStoredUtmParams();

      const { leadCode: generatedCode, whatsappUrl } = await submitLead({
        name,
        phone,
        intent_type: intentType,
        motorcycle_id: motorcycle?.id,
        motorcycle_title: motorcycle?.title,
        motorcycle_year: motorcycle
          ? `${motorcycle.year_fab}/${motorcycle.year_model}`
          : undefined,
        motorcycle_mileage: motorcycle?.mileage,
        motorcycle_price: motorcycle
          ? motorcycle.promotional_price || motorcycle.price
          : undefined,
        has_trade_in: hasTradeIn,
        trade_in_model: hasTradeIn ? tradeInModel.trim() : undefined,
        trade_in_year: hasTradeIn ? tradeInYear.trim() : undefined,
        trade_in_mileage: hasTradeIn ? tradeInMileage.trim() : undefined,
        notes: notes || undefined,
        utms,
      });

      setLeadCode(generatedCode);
      setWhatsAppUrl(whatsappUrl);
      setLoading(false);

      const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!win) {
        window.location.assign(whatsappUrl);
      }
    } catch (err) {
      console.error('Erro ao registrar atendimento:', err);
      setErrorMessage('Não foi possível concluir agora. Tente novamente.');
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/82 backdrop-blur-sm animate-fade-in overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full sm:max-w-[490px] bg-[#111116] border-t sm:border border-white/[0.1] rounded-t-3xl sm:rounded-2xl p-6 sm:p-7 pb-8 sm:pb-7 shadow-machined animate-sheet-up pb-safe max-h-[94vh] overflow-y-auto"
      >
        {/* Mobile Handle */}
        <div className="sm:hidden w-10 h-1 rounded-full bg-white/15 mx-auto mb-5" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors"
          aria-label="Fechar janela"
        >
          <X className="w-4 h-4" />
        </button>

        {!leadCode ? (
          <div>
            <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.15em] text-zinc-300 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-bira-red" />
              <span>Bira Motos Belém · Atendimento Direto</span>
            </div>

            <h3 className="text-xl sm:text-[22px] font-display font-bold tracking-[-0.02em] text-white pr-8 leading-snug">
              {customTitle ||
                (motorcycle
                  ? `Simular proposta — ${motorcycle.model}`
                  : 'Falar com Consultor Bira Motos')}
            </h3>

            <p className="text-xs sm:text-[13px] text-zinc-400 mt-1.5 leading-relaxed">
              {customSubtitle ||
                'Gere seu protocolo exclusivo BIRA e receba simulação de parcelas e avaliação da sua usada direto no WhatsApp.'}
            </p>

            {/* Selected Motorcycle Summary Card */}
            {motorcycle && (
              <div className="mt-4 p-3 rounded-xl bg-[#08080B] border border-white/[0.08] flex items-center gap-3">
                <div className="w-16 h-12 rounded-lg overflow-hidden bg-black flex-shrink-0 border border-white/10">
                  <img
                    src={motorcycle.images[0] || FALLBACK_MOTO_IMAGE}
                    alt={motorcycle.title}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_MOTO_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-white truncate">
                    {motorcycle.title}
                  </h4>
                  <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
                    {motorcycle.year_fab}/{motorcycle.year_model} ·{' '}
                    {motorcycle.mileage.toLocaleString('pt-BR')} km ·{' '}
                    {motorcycle.displacement_cc}cc
                  </p>
                  <p className="text-sm font-display font-bold tabular-nums text-bira-redLight mt-0.5">
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                      maximumFractionDigits: 0,
                    }).format(motorcycle.promotional_price || motorcycle.price)}
                  </p>
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="mt-4 p-3 bg-red-950/50 border border-red-500/30 rounded-xl text-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Seu nome
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ex: Rafael Souza"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    WhatsApp com DDD
                  </label>
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(91) 99999-9999"
                    value={phone}
                    onChange={handlePhoneChange}
                    className="w-full h-11 px-3.5 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-sm font-mono text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Trade-In Option Toggle ("Possui moto para dar na troca?") */}
              <div className="p-3.5 rounded-xl bg-[#09090D] border border-white/[0.07] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-zinc-200 flex items-center gap-1.5">
                    <ArrowLeftRight className="w-3.5 h-3.5 text-bira-red" />
                    <span>Possui moto para dar na troca?</span>
                  </span>

                  <div className="inline-flex rounded-lg bg-[#14141B] p-0.5 border border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => setHasTradeIn(false)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                        !hasTradeIn
                          ? 'bg-white text-black shadow-sm'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Não
                    </button>
                    <button
                      type="button"
                      onClick={() => setHasTradeIn(true)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                        hasTradeIn
                          ? 'bg-bira-red text-white shadow-sm'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Sim
                    </button>
                  </div>
                </div>

                {hasTradeIn && (
                  <div className="pt-2 border-t border-white/[0.06] space-y-2.5 animate-fade-in">
                    <div>
                      <label className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                        Marca e Modelo da sua moto
                      </label>
                      <input
                        type="text"
                        required={hasTradeIn}
                        placeholder="Ex: Honda Bros 160 / Biz 125 / Factor 150"
                        value={tradeInModel}
                        onChange={(e) => setTradeInModel(e.target.value)}
                        className="w-full h-10 px-3 bg-[#060608] border border-white/[0.1] focus:border-bira-red/60 rounded-lg text-xs text-white placeholder-zinc-600 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                          Ano
                        </label>
                        <input
                          type="text"
                          placeholder="Ex: 2021/2021"
                          value={tradeInYear}
                          onChange={(e) => setTradeInYear(e.target.value)}
                          className="w-full h-10 px-3 bg-[#060608] border border-white/[0.1] focus:border-bira-red/60 rounded-lg text-xs font-mono text-white placeholder-zinc-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                          Km aproximado
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="Ex: 22.000"
                          value={tradeInMileage}
                          onChange={(e) => setTradeInMileage(e.target.value)}
                          className="w-full h-10 px-3 bg-[#060608] border border-white/[0.1] focus:border-bira-red/60 rounded-lg text-xs font-mono text-white placeholder-zinc-600 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                  Observação / Entrada pretendida (opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Quero simular com R$ 4.000 de entrada em 48x"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full h-10 px-3.5 bg-[#070709] border border-white/[0.08] focus:border-bira-red/60 rounded-xl text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none transition-colors"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 px-6 rounded-xl font-semibold text-sm text-white bg-bira-red hover:bg-bira-redDark active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-bira-glow disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Gerando protocolo BIRA...</span>
                    </>
                  ) : (
                    <>
                      <span>Simular agora no WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <p className="flex items-start justify-center gap-1.5 text-[10.5px] text-zinc-500 pt-0.5 text-center leading-snug">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>
                  Segurança Grupo Bira: não realizamos transações via PIX para contas de pessoas físicas ou vendedores.
                </span>
              </p>
            </form>
          </div>
        ) : (
          <div className="py-4 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <Check className="w-6 h-6" strokeWidth={2.2} />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-display font-bold text-white">
                Protocolo gerado com sucesso!
              </h3>
              <p className="text-xs text-zinc-400">
                Sua proposta já está formatada para a Central Comercial da Bira Motos Belém.
              </p>
            </div>

            <div className="py-3 px-6 bg-[#070709] border border-bira-red/40 rounded-xl inline-block">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                Protocolo Oficial
              </span>
              <span className="text-2xl font-mono font-bold text-white tracking-wider">
                {leadCode}
              </span>
            </div>

            <div className="pt-2 space-y-2.5">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setTimeout(onClose, 600)}
                className="w-full h-12 px-6 rounded-xl bg-bira-red hover:bg-bira-redDark text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-bira-glow transition-colors"
              >
                <span>Abrir conversa no WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                Voltar ao showroom
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
