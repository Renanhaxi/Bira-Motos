'use client';

import React from 'react';
import { MapPin, Navigation, Clock, Phone, ArrowUpRight, Truck } from 'lucide-react';
import {
  BIRA_ADDRESS_SHORT,
  BIRA_CEP,
  BIRA_PHONE_DISPLAY,
} from '@/lib/whatsapp';

export default function LocationMap() {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Bira Motos Travessa Padre Eutíquio 2375 Jurunas Belém PA'
  )}`;
  const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(
    'Travessa Padre Eutíquio 2375 Belém PA'
  )}&navigate=yes`;

  return (
    <section
      id="localizacao"
      className="py-16 sm:py-24 border-t border-white/[0.06] bg-[#09090C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Institutional Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.15em] text-bira-redLight">
                <span className="w-5 h-[2px] bg-bira-red" />
                <span>Showroom Físico · Grupo Bira</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-[-0.03em] text-white leading-tight">
                Venha ouvir o barulho da sua conquista em Belém.
              </h2>

              <p className="text-sm text-zinc-400 leading-relaxed">
                Visite nossa loja na Travessa Padre Eutíquio para conferir cada seminova de perto, tomar um café com nossa equipe ou solicitar entrega direta na sua casa.
              </p>
            </div>

            <div className="rounded-2xl card-machined divide-y divide-white/[0.06]">
              <div className="p-4 flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-bira-red flex-shrink-0 mt-1" strokeWidth={1.9} />
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Endereço Oficial
                  </span>
                  <p className="text-sm font-medium text-white mt-0.5">
                    {BIRA_ADDRESS_SHORT}
                  </p>
                  <span className="text-xs text-zinc-400 font-mono">{BIRA_CEP}</span>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3.5">
                <Clock
                  className="w-4 h-4 text-bira-silver flex-shrink-0 mt-1"
                  strokeWidth={1.8}
                />
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Horário de Atendimento
                  </span>
                  <p className="text-xs sm:text-[13px] text-zinc-200 mt-0.5">
                    Segunda a Sexta: <span className="font-mono text-white">08h00 – 18h00</span>
                  </p>
                  <p className="text-xs sm:text-[13px] text-zinc-200">
                    Sábado: <span className="font-mono text-white">08h00 – 12h00</span>
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-start justify-between gap-3.5">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-bira-red flex-shrink-0 mt-1" strokeWidth={1.8} />
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block">
                      Central de Atendimento (WhatsApp)
                    </span>
                    <p className="text-sm font-mono font-semibold text-white mt-0.5">
                      {BIRA_PHONE_DISPLAY}
                    </p>
                  </div>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[10.5px] text-zinc-300">
                  <Truck className="w-3.5 h-3.5 text-bira-red" />
                  Entrega em domicílio
                </span>
              </div>
            </div>

            {/* 1-Tap Navigation */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-xl bg-bira-red hover:bg-bira-redDark text-white font-semibold text-xs sm:text-[13px] transition-all shadow-bira-glow flex items-center justify-center gap-2"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Google Maps</span>
              </a>

              <a
                href={wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] text-zinc-200 hover:text-white font-medium text-xs sm:text-[13px] transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Ir com Waze</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
              </a>
            </div>
          </div>

          {/* Right Map Frame */}
          <div className="lg:col-span-7 h-[340px] sm:h-[430px] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#111115] relative shadow-machined">
            <iframe
              title="Localização Bira Motos Belém"
              src="https://maps.google.com/maps?q=Travessa+Padre+Eutiquio+2375+Belem+PA&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 grayscale contrast-125 brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-500"
              allowFullScreen
              loading="lazy"
            />
            <div className="pointer-events-none absolute bottom-3.5 left-3.5 bg-[#070709]/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15 text-xs text-zinc-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-bira-red animate-pulse" />
              <span className="font-semibold text-white">Bira Motos Belém</span>
              <span className="text-zinc-500">·</span>
              <span className="text-zinc-300">Tv. Padre Eutíquio, 2375</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
