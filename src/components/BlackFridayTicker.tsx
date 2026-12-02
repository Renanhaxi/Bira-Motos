'use client';

import React from 'react';

export default function BlackFridayTicker() {
  const highlights = [
    {
      label: 'GRUPO BIRA · DESDE 1978',
      detail: 'Confiança que atravessa gerações, agora em duas rodas em Belém',
    },
    {
      label: '100% SEMINOVAS REVISADAS',
      detail: 'Quilometragem real, revisão mecânica comprovada e laudo aprovado',
    },
    {
      label: 'GARANTIA DE 90 DIAS',
      detail: 'Cobertura documental completa de motor e câmbio',
    },
    {
      label: 'MELHOR AVALIAÇÃO NA TROCA',
      detail: 'Recebemos sua moto usada como entrada na troca por outra seminova',
    },
  ];

  return (
    <div className="relative overflow-hidden bg-[#0B0B0F] border-b border-white/[0.07] py-2.5 select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#0B0B0F] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#0B0B0F] to-transparent z-10" />

      <div className="flex w-max animate-ticker hover:[animation-play-state:paused]">
        {[...highlights, ...highlights, ...highlights].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 mx-6 sm:mx-7 text-xs whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-bira-red flex-shrink-0" />
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-bira-silver uppercase">
              {item.label}
            </span>
            <span className="text-zinc-300 font-normal">{item.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
