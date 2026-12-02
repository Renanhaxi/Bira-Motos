import { CreateLeadInput, Lead } from '@/types/lead';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { USE_SUPABASE } from './motorcycles';

const LOCAL_LEADS_STORAGE_KEY = 'bira_motos_local_leads_v1';

export const MOCK_LEADS: Lead[] = [
  {
    id: 'bira-lead-seed-001',
    motorcycle_id: 'b1a00002-78b0-4000-8000-000000000002',
    lead_code: 'BIRA-4819',
    name: 'Rafael Moraes Souza',
    phone: '(91) 98412-7730',
    intent_type: 'compra_seminova',
    motorcycle_title: 'Yamaha Fazer FZ25 Connected ABS',
    motorcycle_year: '2024/2024',
    motorcycle_mileage: 5800,
    motorcycle_price: 23800,
    has_trade_in: true,
    trade_in_model: 'Honda CG 160 Fan ESDi',
    trade_in_year: '2020',
    trade_in_mileage: '28.000',
    notes: 'Deseja dar CG 160 Fan 2020 de entrada e financiar a diferença em 36x.',
    utm_source: 'instagram',
    utm_medium: 'bio',
    utm_campaign: 'vitrine_seminovas_belem',
    referrer: 'instagram.com',
    status: 'em_negociacao',
    commission_status: 'pendente',
    commission_value: 350.0,
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'bira-lead-seed-002',
    motorcycle_id: 'b1a00006-78b0-4000-8000-000000000006',
    lead_code: 'BIRA-7204',
    name: 'André Luiz Cavalcante',
    phone: '(91) 99188-4022',
    intent_type: 'compra_seminova',
    motorcycle_title: 'BMW G 310 GS ABS',
    motorcycle_year: '2022/2023',
    motorcycle_mileage: 12100,
    motorcycle_price: 34500,
    has_trade_in: true,
    trade_in_model: 'Honda Bros 160 ESDD',
    trade_in_year: '2021',
    trade_in_mileage: '21.500',
    notes: 'Agendou visita presencial na Tv. Padre Eutíquio para vistoria da Bros.',
    utm_source: 'meta_ads',
    utm_medium: 'cpc',
    utm_campaign: 'trail_premium_belem',
    referrer: 'l.instagram.com',
    status: 'fechado',
    commission_status: 'confirmada',
    commission_value: 350.0,
    created_at: new Date(Date.now() - 3600000 * 16).toISOString(),
  },
  {
    id: 'bira-lead-seed-003',
    motorcycle_id: 'b1a00003-78b0-4000-8000-000000000003',
    lead_code: 'BIRA-3195',
    name: 'Camila Rodrigues Lima',
    phone: '(91) 98209-6411',
    intent_type: 'compra_seminova',
    motorcycle_title: 'Honda PCX 160 DLX ABS',
    motorcycle_year: '2023/2023',
    motorcycle_mileage: 8900,
    motorcycle_price: 20400,
    has_trade_in: false,
    notes: 'Simulação com R$ 5.000 de entrada via PIX na loja + financiamento.',
    utm_source: 'google',
    utm_medium: 'organic',
    utm_campaign: 'scooter_belem',
    referrer: 'google.com.br',
    status: 'novo',
    commission_status: 'pendente',
    commission_value: 350.0,
    created_at: new Date(Date.now() - 3600000 * 0.8).toISOString(),
  },
];

export function generateBiraProtocol(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `BIRA-${randomDigits}`;
}

function readLocalLeads(): Lead[] {
  if (typeof window === 'undefined') return MOCK_LEADS;
  try {
    const raw = window.localStorage.getItem(LOCAL_LEADS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        LOCAL_LEADS_STORAGE_KEY,
        JSON.stringify(MOCK_LEADS)
      );
      return MOCK_LEADS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : MOCK_LEADS;
  } catch {
    return MOCK_LEADS;
  }
}

function writeLocalLeads(leads: Lead[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_LEADS_STORAGE_KEY, JSON.stringify(leads));
  } catch {}
}

export interface SubmitLeadResult {
  lead: Lead;
  leadCode: string;
  whatsappUrl: string;
}

/**
 * MOCK-FIRST LEAD SUBMISSION ("FIOS DESENCAPADOS")
 * Gera protocolo único `BIRA-XXXX`, salva temporariamente no `localStorage` + console.info
 * sem depender de banco ativo, e retorna imediatamente o link estruturado do WhatsApp Bira Motos.
 */
export async function submitLead(
  leadData: CreateLeadInput
): Promise<SubmitLeadResult> {
  const leadCode = generateBiraProtocol();

  const newLead: Lead = {
    id: `bira-lead-${Date.now()}`,
    motorcycle_id: leadData.motorcycle_id || null,
    lead_code: leadCode,
    name: leadData.name.trim(),
    phone: leadData.phone.trim(),
    intent_type: leadData.intent_type,
    motorcycle_title: leadData.motorcycle_title || null,
    motorcycle_year: leadData.motorcycle_year || null,
    motorcycle_mileage: leadData.motorcycle_mileage ?? null,
    motorcycle_price: leadData.motorcycle_price ?? null,
    has_trade_in: Boolean(leadData.has_trade_in),
    trade_in_model: leadData.trade_in_model || null,
    trade_in_year: leadData.trade_in_year || null,
    trade_in_mileage: leadData.trade_in_mileage || null,
    notes: leadData.notes || null,
    utm_source: leadData.utms?.utm_source || 'direct',
    utm_medium: leadData.utms?.utm_medium || 'organic',
    utm_campaign: leadData.utms?.utm_campaign || null,
    utm_term: leadData.utms?.utm_term || null,
    referrer: leadData.utms?.referrer || null,
    status: 'novo',
    commission_status: 'pendente',
    commission_value: 350.0,
    created_at: new Date().toISOString(),
  };

  // --- FIOS DESENCAPADOS: PLUG SUPABASE AQUI ---
  // if (USE_SUPABASE) {
  //   const res = await fetch('/api/lead', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ ...leadData, lead_code: leadCode }),
  //   });
  //   if (res.ok) {
  //     const json = await res.json();
  //     if (json.configured && json.lead) {
  //       const persistedLead = json.lead as Lead;
  //       const whatsappUrl = buildWhatsAppLink({
  //         leadCode: persistedLead.lead_code,
  //         customerName: persistedLead.name,
  //         motorcycleTitle: persistedLead.motorcycle_title,
  //         motorcycleYear: persistedLead.motorcycle_year,
  //         motorcycleMileage: persistedLead.motorcycle_mileage,
  //         motorcyclePrice: persistedLead.motorcycle_price,
  //         intentType: persistedLead.intent_type,
  //         hasTradeIn: persistedLead.has_trade_in,
  //         tradeInModel: persistedLead.trade_in_model,
  //         tradeInYear: persistedLead.trade_in_year,
  //         tradeInMileage: persistedLead.trade_in_mileage,
  //         notes: persistedLead.notes,
  //       });
  //       return { lead: persistedLead, leadCode: persistedLead.lead_code, whatsappUrl };
  //     }
  //   }
  // }

  if (USE_SUPABASE) {
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...leadData, lead_code: leadCode }),
      });
    } catch {
      // Nunca trava a experiência de conversão caso o banco ainda não esteja conectado
    }
  }

  // Registro local de demonstração (visível em /admin/leads e console)
  console.info('[Bira Motos Mock Lead Registrado]', newLead);
  const existing = readLocalLeads();
  writeLocalLeads([newLead, ...existing]);

  const whatsappUrl = buildWhatsAppLink({
    leadCode,
    customerName: newLead.name,
    motorcycleTitle: newLead.motorcycle_title,
    motorcycleYear: newLead.motorcycle_year,
    motorcycleMileage: newLead.motorcycle_mileage,
    motorcyclePrice: newLead.motorcycle_price,
    intentType: newLead.intent_type,
    hasTradeIn: newLead.has_trade_in,
    tradeInModel: newLead.trade_in_model,
    tradeInYear: newLead.trade_in_year,
    tradeInMileage: newLead.trade_in_mileage,
    notes: newLead.notes,
  });

  return {
    lead: newLead,
    leadCode,
    whatsappUrl,
  };
}

export async function getLeads(): Promise<Lead[]> {
  // --- FIOS DESENCAPADOS: PLUG SUPABASE AQUI ---
  // if (USE_SUPABASE) {
  //   const res = await fetch('/api/admin/leads', { cache: 'no-store' });
  //   if (res.ok) {
  //     const json = await res.json();
  //     if (json.configured && Array.isArray(json.leads)) {
  //       return json.leads as Lead[];
  //     }
  //   }
  // }

  return readLocalLeads();
}

export async function updateLeadStatus(
  id: string,
  status: Lead['status'],
  commission_status: Lead['commission_status']
): Promise<boolean> {
  if (USE_SUPABASE) {
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status, commission_status }),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.configured) return true;
      }
    } catch {}
  }

  const leads = readLocalLeads();
  writeLocalLeads(
    leads.map((l) => (l.id === id ? { ...l, status, commission_status } : l))
  );
  return true;
}
