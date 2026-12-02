'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Check, ArrowRight, ArrowLeft, Loader2, ArrowLeftRight } from 'lucide-react';
import { captureUtmParams, getStoredUtmParams } from '@/lib/utmTracker';
import { submitLead } from '@/lib/data/leads';
import { BIRA_ADDRESS_SHORT } from '@/lib/whatsapp';

export default function AvaliacaoTrocaPage() {
  const [motoModel, setMotoModel] = useState('');
  const [motoYear, setMotoYear] = useState('');
  const [motoKm, setMotoKm] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [targetMoto, setTargetMoto] = useState('');

  const [loading, setLoading] = useState(false);
  const [leadCode, setLeadCode] = useState<string | null>(null);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  useEffect(() => {
    captureUtmParams();
  }, []);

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
    if (!name.trim() || !phone.trim() || !motoModel.trim()) return;

    setLoading(true);
    try {
      const utms = getStoredUtmParams();
      const notes = `Interesse na troca (moto como entrada): ${
        targetMoto || 'Conferir opções seminovas do pátio'
      }.`;

      const { leadCode: generatedCode, whatsappUrl } = await submitLead({
        name,
        phone,
        intent_type: 'troca_moto',
        has_trade_in: true,
        trade_in_model: motoModel,
        trade_in_year: motoYear || undefined,
        trade_in_mileage: motoKm || undefined,
        notes,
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
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen py-8 sm:py-16 overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 showroom-grid" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 showroom-spotlight" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors h-9 px-3.5 rounded-lg bg-white/[0.04] border border-white/[0.08]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar ao showroom</span>
        </Link>

        {/* Header */}
        <div className="space-y-3.5 max-w-2xl">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.15em] text-bira-redLight">
            <span className="w-5 h-[2px] bg-bira-red" />
            <span>Entrada na Troca · Grupo Bira Belém</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-[-0.03em] text-white leading-[1.08]">
            Use sua moto usada como{' '}
            <span className="text-bira-red">entrada na troca.</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Recebemos sua moto usada como entrada na negociação por qualquer seminova do nosso estoque — inclusive na modalidade{' '}
            <strong className="text-white">Troca com Troco</strong>.
          </p>
        </div>

        {/* Form Card */}
        <div className="card-machined rounded-2xl sm:rounded-3xl p-5 sm:p-9">
          {!leadCode ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-white/[0.06]">
                <div className="w-10 h-10 rounded-xl bg-bira-red/15 border border-bira-red/30 flex items-center justify-center flex-shrink-0">
                  <ArrowLeftRight className="w-5 h-5 text-bira-red" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-display font-bold text-white">
                    Ficha de Pré-Avaliação para Troca
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Informe os dados da sua moto de entrada para receber uma proposta pelo WhatsApp.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Marca, modelo e cilindrada da sua moto de entrada
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Honda Bros 160 ESDD / Yamaha Factor 150 / Biz 125"
                    value={motoModel}
                    onChange={(e) => setMotoModel(e.target.value)}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-base sm:text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Ano Fab / Modelo
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: 2021/2022"
                    value={motoYear}
                    onChange={(e) => setMotoYear(e.target.value)}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-base sm:text-sm font-mono text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Quilometragem aproximada
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Ex: 19.500"
                    value={motoKm}
                    onChange={(e) => setMotoKm(e.target.value)}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-base sm:text-sm font-mono text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Qual seminova da Bira Motos pretende pegar na troca?
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Fazer FZ25, PCX 160, XRE 300 ou quero sugestões do estoque"
                    value={targetMoto}
                    onChange={(e) => setTargetMoto(e.target.value)}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-base sm:text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Seu nome
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Seu nome completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-base sm:text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Seu WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(91) 99999-9999"
                    value={phone}
                    onChange={handlePhoneChange}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-base sm:text-sm font-mono text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-bira-red hover:bg-bira-redDark active:scale-[0.99] text-white font-semibold text-sm transition-all shadow-bira-glow flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Gerando protocolo BIRA...</span>
                  </>
                ) : (
                  <>
                    <span>Avaliar minha moto na troca</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" strokeWidth={2.2} />
              </div>
              <h3 className="text-2xl font-display font-bold text-white">
                Pré-avaliação de troca iniciada!
              </h3>
              <div className="py-3 px-6 bg-[#070709] border border-bira-red/40 rounded-xl inline-block">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                  Protocolo Oficial
                </span>
                <span className="text-2xl font-mono font-bold text-white">
                  {leadCode}
                </span>
              </div>
              <div className="max-w-xs mx-auto pt-2">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 px-6 rounded-xl bg-bira-red hover:bg-bira-redDark text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-bira-glow"
                >
                  <span>Abrir conversa no WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {[
            {
              q: 'Como funciona a Troca com Troco?',
              a: 'Se a sua moto usada de entrada tiver valor superior à seminova escolhida, pagamos a diferença na sua conta titular no ato da troca.',
            },
            {
              q: 'Aceitam moto com financiamento?',
              a: 'Sim! Fazemos o levantamento do saldo devedor junto ao banco, quitamos o contrato e usamos o crédito restante na troca.',
            },
            {
              q: 'Onde é feita a avaliação final?',
              a: `Iniciamos pelo WhatsApp e concluímos a vistoria rápida em 20 minutos na nossa loja (${BIRA_ADDRESS_SHORT}).`,
            },
          ].map((faq) => (
            <div
              key={faq.q}
              className="p-5 rounded-2xl bg-[#0B0B0F] border border-white/[0.06] space-y-2"
            >
              <h3 className="text-sm font-display font-semibold text-white">{faq.q}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
