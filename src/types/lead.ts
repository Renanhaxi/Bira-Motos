export type LeadIntentType =
  | 'compra_seminova'
  | 'troca_moto'
  | 'encomenda_moto'
  | 'simulacao_financiamento';

export type LeadStatus = 'novo' | 'em_negociacao' | 'fechado' | 'perdido';
export type CommissionStatus = 'pendente' | 'confirmada' | 'paga' | 'recusada';

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  referrer?: string;
}

/**
 * Contrato de Dados espelhado 1:1 com a tabela `public.leads` no Supabase.
 * Protocolo único no formato `BIRA-XXXX`.
 */
export interface Lead {
  id: string;
  motorcycle_id?: string | null;
  lead_code: string; // Ex: BIRA-4829
  name: string;
  phone: string;
  intent_type: LeadIntentType;
  motorcycle_title?: string | null;
  motorcycle_year?: string | null;
  motorcycle_mileage?: number | null;
  motorcycle_price?: number | null;
  has_trade_in?: boolean;
  trade_in_model?: string | null;
  trade_in_year?: string | null;
  trade_in_mileage?: string | null;
  notes?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_term?: string | null;
  referrer?: string | null;
  status: LeadStatus;
  commission_status: CommissionStatus;
  commission_value: number;
  created_at: string;
}

export interface CreateLeadInput {
  name: string;
  phone: string;
  intent_type: LeadIntentType;
  motorcycle_id?: string;
  motorcycle_title?: string;
  motorcycle_year?: string;
  motorcycle_mileage?: number;
  motorcycle_price?: number;
  has_trade_in?: boolean;
  trade_in_model?: string;
  trade_in_year?: string;
  trade_in_mileage?: string;
  notes?: string;
  utms?: UtmParams;
}
