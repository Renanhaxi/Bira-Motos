'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Check, Loader2 } from 'lucide-react';
import { captureUtmParams, getStoredUtmParams } from '@/lib/utmTracker';
import { submitLead } from '@/lib/data/leads';

const QUICK_MOTOS = [
  'Honda Sahara 300 Seminova',
  'Yamaha Lander 250 ABS',
  'Honda CB 300F Twister',
  'Yamaha NMAX 160 ABS',
  'Honda Bros 160 ESDD',
  'Royal Enfield Meteor 350',
];

export default function EncomendaMotoPage() {
  const [model, setModel] = useState('');
  const [yearMin, setYearMin] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [notes, setNotes] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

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
    if (!name.trim() || !phone.trim() || !model.trim()) return;

    setLoading(true);
    try {
      const utms = getStoredUtmParams();
      const orderNotes = `Encomenda de Seminova: ${model} | Ano mín.: ${
        yearMin || 'A combinar'
      } | Orçamento: ${maxBudget || 'A combinar'} | Preferências: ${
        notes || 'Sem observações extras'
      }.`;

      const { leadCode: generatedCode, whatsappUrl } = await submitLead({
        name,
        phone,
        intent_type: 'encomenda_moto',
        notes: orderNotes,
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
    <div className="relative min-h-screen py-10 sm:py-16 overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 showroom-grid" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 showroom-spotlight" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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
            <span>Radar de Seminovas · Bira Motos Belém</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-[-0.03em] text-white leading-[1.1]">
            Encomende sua próxima{' '}
            <span className="text-bira-red">moto seminova sob medida.</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Nossa equipe seleciona exemplares seminovos com baixa quilometragem, laudo aprovado e entrega revisada com 90 dias de garantia em Belém.
          </p>
        </div>

        {/* Form Card */}
        <div className="card-machined rounded-3xl p-6 sm:p-9">
          {!leadCode ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2 pb-4 border-b border-white/[0.06]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
                  Sugestões rápidas — toque para preencher:
                </span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_MOTOS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setModel(item)}
                      className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
                        model === item
                          ? 'bg-bira-red text-white border-bira-red font-semibold'
                          : 'bg-[#070709] text-zinc-300 border-white/[0.08] hover:border-white/20'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Marca, modelo ou cilindrada desejada
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Honda Sahara 300 / Yamaha Lander 250 / CB 300F Twister"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Ano mínimo
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: 2022 em diante"
                    value={yearMin}
                    onChange={(e) => setYearMin(e.target.value)}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-sm font-mono text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Faixa de valor pretendida
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Até R$ 28.000"
                    value={maxBudget}
                    onChange={(e) => setMaxBudget(e.target.value)}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-sm font-mono text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Preferências (cor, freio ABS, moto na troca)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Preferência por freio ABS e baixa km; tenho Biz 2020 na troca"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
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
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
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
                    className="w-full h-12 px-4 bg-[#070709] border border-white/[0.09] focus:border-bira-red/60 rounded-xl text-sm font-mono text-white placeholder-zinc-600 focus:outline-none transition-colors"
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
                    <span>Registrando encomenda...</span>
                  </>
                ) : (
                  <>
                    <span>Registrar encomenda no WhatsApp</span>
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
                Encomenda registrada no Radar Bira!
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
                  <span>Falar com consultor agora</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
