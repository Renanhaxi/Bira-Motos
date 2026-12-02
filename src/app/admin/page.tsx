'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Bike,
  Users,
  DollarSign,
  ArrowRight,
  Clock,
  PlusCircle,
} from 'lucide-react';
import { Motorcycle, Lead } from '@/types';
import { getMotorcycles } from '@/lib/data/motorcycles';
import { getLeads } from '@/lib/data/leads';

export default function AdminDashboardPage() {
  const [motorcycles, setMotorcycles] = useState<Motorcycle[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    async function load() {
      const [mData, lData] = await Promise.all([getMotorcycles(), getLeads()]);
      setMotorcycles(mData);
      setLeads(lData);
    }
    load();
  }, []);

  const totalMotos = motorcycles.length;
  const availableMotos = motorcycles.filter((v) => v.status === 'disponivel').length;
  const totalLeads = leads.length;
  const pendingLeads = leads.filter((l) => l.commission_status === 'pendente').length;
  const confirmedLeads = leads.filter(
    (l) => l.commission_status === 'confirmada' || l.commission_status === 'paga'
  ).length;
  const totalStockValue = motorcycles.reduce(
    (acc, m) => acc + (m.promotional_price || m.price),
    0
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Painel Geral — Bira Motos Belém
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Controle de motos seminovas, leads com protocolo BIRA e rastreamento de origem.
          </p>
        </div>

        <Link
          href="/admin/estoque"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bira-red hover:bg-bira-redDark text-white font-bold text-xs shadow-bira-glow transition-all self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Cadastrar Seminova</span>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-surface border border-surface-border space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Seminovas no Pátio
            </span>
            <Bike className="w-4 h-4 text-bira-red" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white font-display">
              {totalMotos}
            </span>
            <span className="text-xs text-emerald-400 font-medium">
              ({availableMotos} disponíveis)
            </span>
          </div>
          <p className="text-[11px] text-zinc-500">100% revisadas com garantia</p>
        </div>

        <div className="p-5 rounded-2xl bg-surface border border-surface-border space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Protocolos Gerados
            </span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white font-display">
              {totalLeads}
            </span>
            <span className="text-xs text-bira-amberLight font-medium">
              ({pendingLeads} em negociação)
            </span>
          </div>
          <p className="text-[11px] text-zinc-500">Leads enviados ao WhatsApp Bira</p>
        </div>

        <div className="p-5 rounded-2xl bg-surface border border-surface-border space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Valor em Pátio
            </span>
            <Clock className="w-4 h-4 text-bira-silver" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-white font-display">
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
                maximumFractionDigits: 0,
              }).format(totalStockValue)}
            </span>
          </div>
          <p className="text-[11px] text-zinc-500">Soma das seminovas ativas</p>
        </div>

        <div className="p-5 rounded-2xl bg-surface border border-surface-border space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Vendas Conciliadas
            </span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-emerald-400 font-display">
              {confirmedLeads}
            </span>
          </div>
          <p className="text-[11px] text-zinc-500">Negócios fechados pelo site</p>
        </div>
      </div>

      {/* Recent Leads Table */}
      <div className="bg-surface border border-surface-border rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white font-display">
              Últimos Protocolos BIRA-XXXX Gerados
            </h3>
            <p className="text-xs text-zinc-400">
              Acompanhe em tempo real cada simulação e proposta de troca vinda do catálogo.
            </p>
          </div>

          <Link
            href="/admin/leads"
            className="text-xs text-bira-redLight hover:underline font-semibold flex items-center gap-1"
          >
            <span>Ver Todos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] text-zinc-400 uppercase tracking-wider">
                <th className="py-3 px-3">Protocolo</th>
                <th className="py-3 px-3">Cliente</th>
                <th className="py-3 px-3">WhatsApp</th>
                <th className="py-3 px-3">Moto / Interesse</th>
                <th className="py-3 px-3">Moto na Troca</th>
                <th className="py-3 px-3">Origem</th>
                <th className="py-3 px-3">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-zinc-200">
              {leads.slice(0, 6).map((lead) => (
                <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-3">
                    <span className="font-mono font-bold text-white bg-bira-red/20 border border-bira-red/40 px-2 py-1 rounded">
                      {lead.lead_code}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 font-semibold text-white">{lead.name}</td>
                  <td className="py-3.5 px-3 font-mono text-zinc-300">{lead.phone}</td>
                  <td className="py-3.5 px-3">
                    <span className="line-clamp-1 text-zinc-200">
                      {lead.motorcycle_title ||
                        (lead.intent_type === 'troca_moto'
                          ? 'Avaliação na Troca'
                          : 'Encomenda Radar')}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-400">
                    {lead.has_trade_in && lead.trade_in_model
                      ? `${lead.trade_in_model} (${lead.trade_in_year || 'N/I'})`
                      : 'Sem troca'}
                  </td>
                  <td className="py-3.5 px-3 text-zinc-400">
                    <span className="bg-[#09090D] px-2 py-0.5 rounded border border-white/[0.08] font-mono text-[11px]">
                      {lead.utm_source || 'direct'}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-400 font-mono text-[11px]">
                    {new Date(lead.created_at).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
