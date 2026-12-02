'use client';

import React from 'react';
import { Gauge, Wrench, ShieldCheck, FileCheck2 } from 'lucide-react';

export default function TrustBadges() {
  const pillars = [
    {
      index: '01',
      title: 'Quilometragem Real',
      desc: 'Odômetro conferido e registrado com destaque em todas as seminovas.',
      icon: Gauge,
    },
    {
      index: '02',
      title: 'Revisão Mecânica Comprovada',
      desc: 'Inspeção rigorosa de motor, relação, freios, suspensão e parte elétrica.',
      icon: Wrench,
    },
    {
      index: '03',
      title: 'Garantia de 90 Dias',
      desc: 'Garantia contratual real de motor e câmbio com respaldo Grupo Bira.',
      icon: ShieldCheck,
    },
    {
      index: '04',
      title: 'Laudo de Procedência Aprovado',
      desc: 'Sem leilão, sem sinistro e documentação pronta para transferência.',
      icon: FileCheck2,
    },
  ];

  return (
    <section
      aria-label="Selos de Confiança Bira Motos Seminovas"
      className="bg-[#0B0B0F] border-b border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.index}
                className="py-5 sm:py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-lg bg-bira-red/10 border border-bira-red/25 flex items-center justify-center text-bira-red flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" strokeWidth={1.9} />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-zinc-500">{item.index}</span>
                    <h3 className="text-[13.5px] font-display font-semibold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
