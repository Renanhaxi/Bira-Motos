'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  Phone,
  Filter,
} from 'lucide-react';
import { Lead, CommissionStatus, LeadStatus } from '@/types';
import { getLeads, updateLeadStatus } from '@/lib/data/leads';

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todos');

  const loadLeads = async () => {
    setLoading(true);
    const data = await getLeads();
    setLeads(data);
    setLoading(false);
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleUpdateStatus = async (
    id: string,
    status: LeadStatus,
    commissionStatus: CommissionStatus
  ) => {
    await updateLeadStatus(id, status, commissionStatus);
    loadLeads();
  };

  const filtered = leads.filter((l) => {
    const matchesSearch =
      l.lead_code.toLowerCase().includes(search.toLowerCase()) ||
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.phone.includes(search) ||
      (l.motorcycle_title &&
        l.motorcycle_title.toLowerCase().includes(search.toLowerCase())) ||
      (l.trade_in_model &&
        l.trade_in_model.toLowerCase().includes(search.toLowerCase()));

    if (!matchesSearch) return false;

    if (statusFilter !== 'todos' && l.commission_status !== statusFilter) {
      return false;
    }

    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-display">
          Protocolos BIRA-XXXX & Propostas Recebidas
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1">
          Acompanhe cada cliente encaminhado ao WhatsApp oficial da Bira Motos Belém, incluindo motos oferecidas na troca.
        </p>
      </div>

      {/* Control bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-surface p-4 rounded-2xl border border-surface-border">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por código BIRA-XXXX, cliente, WhatsApp ou moto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#070709] border border-surface-border rounded-xl text-white text-xs placeholder-zinc-500 focus:outline-none focus:border-bira-red"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-zinc-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#070709] border border-surface-border rounded-xl text-white text-xs px-3 py-2.5 focus:border-bira-red"
          >
            <option value="todos">Todos os Atendimentos</option>
            <option value="pendente">Em Negociação</option>
            <option value="confirmada">Venda Confirmada</option>
            <option value="paga">Concluídos</option>
          </select>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-surface border border-surface-border rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.08] text-zinc-400 uppercase tracking-wider bg-[#0B0B0F]">
                <th className="py-3.5 px-4">Protocolo</th>
                <th className="py-3.5 px-4">Cliente & Contato</th>
                <th className="py-3.5 px-4">Moto Seminova / Interesse</th>
                <th className="py-3.5 px-4">Moto na Troca</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-zinc-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-400">
                    Carregando leads...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-400">
                    Nenhum protocolo encontrado.
                  </td>
                </tr>
              ) : (
                filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-mono font-black text-white bg-bira-red/20 border border-bira-red/40 px-2.5 py-1 rounded inline-block text-xs">
                        {lead.lead_code}
                      </div>
                      <div className="text-[10px] text-zinc-500 mt-1 font-mono">
                        {new Date(lead.created_at).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <p className="font-bold text-white text-sm">{lead.name}</p>
                      <a
                        href={`https://wa.me/55${lead.phone.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-emerald-400 hover:underline mt-0.5 font-mono"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{lead.phone}</span>
                      </a>
                    </td>

                    <td className="py-4 px-4 max-w-xs">
                      <p className="font-semibold text-zinc-100 truncate">
                        {lead.motorcycle_title ||
                          (lead.intent_type === 'troca_moto'
                            ? 'Avaliação de Moto na Troca'
                            : 'Encomenda Sob Medida')}
                      </p>
                      {lead.notes && (
                        <p className="text-[10.5px] text-zinc-400 line-clamp-2 mt-0.5">
                          {lead.notes}
                        </p>
                      )}
                    </td>

                    <td className="py-4 px-4">
                      {lead.has_trade_in && lead.trade_in_model ? (
                        <div className="space-y-0.5">
                          <span className="font-semibold text-bira-amberLight block">
                            {lead.trade_in_model}
                          </span>
                          <span className="text-[10.5px] font-mono text-zinc-400 block">
                            Ano {lead.trade_in_year || 'N/I'} ·{' '}
                            {lead.trade_in_mileage ? `${lead.trade_in_mileage} km` : 'Km N/I'}
                          </span>
                        </div>
                      ) : (
                        <span className="text-zinc-500">Sem moto na troca</span>
                      )}
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          lead.commission_status === 'paga'
                            ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/50'
                            : lead.commission_status === 'confirmada'
                            ? 'bg-blue-900/60 text-blue-300 border border-blue-500/50'
                            : 'bg-amber-900/40 text-amber-300 border border-amber-500/35'
                        }`}
                      >
                        {lead.commission_status === 'paga' && '✓ Negócio Concluído'}
                        {lead.commission_status === 'confirmada' && '★ Venda Fechada'}
                        {lead.commission_status === 'pendente' && '⏳ Em Atendimento'}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {lead.commission_status === 'pendente' && (
                          <button
                            onClick={() =>
                              handleUpdateStatus(lead.id, 'fechado', 'confirmada')
                            }
                            className="px-2.5 py-1 rounded-lg bg-bira-red/25 hover:bg-bira-red border border-bira-red/50 text-white text-[10px] font-bold transition-all"
                          >
                            Confirmar Venda
                          </button>
                        )}

                        {lead.commission_status === 'confirmada' && (
                          <button
                            onClick={() =>
                              handleUpdateStatus(lead.id, 'fechado', 'paga')
                            }
                            className="px-2.5 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 border border-emerald-500/50 text-emerald-200 hover:text-white text-[10px] font-bold transition-all"
                          >
                            Concluir
                          </button>
                        )}

                        {lead.commission_status === 'paga' && (
                          <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1 justify-end">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Finalizado
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
