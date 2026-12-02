export const BIRA_OFFICIAL_PHONE = '5591993121999';
export const BIRA_PHONE_DISPLAY = '(91) 99312-1999';
export const BIRA_ADDRESS_SHORT = 'Tv. Padre Eutíquio, 2375 — Batista Campos / Jurunas, Belém/PA';
export const BIRA_CEP = 'CEP 66033-726';
export const BIRA_HOURS = 'Seg a Sex: 08h às 18h · Sáb: 08h às 12h';
export const BIRA_INSTAGRAM_URL = 'https://www.instagram.com/biramotosbelem';
export const BIRA_INSTAGRAM_HANDLE = '@biramotosbelem';
export const BIRA_EMAIL = 'bira.veiculos@hotmail.com';

export interface WhatsAppMessagePayload {
  leadCode: string;
  customerName: string;
  motorcycleTitle?: string | null;
  motorcycleYear?: string | null;
  motorcycleMileage?: number | null;
  motorcyclePrice?: number | null;
  intentType: string;
  hasTradeIn?: boolean;
  tradeInModel?: string | null;
  tradeInYear?: string | null;
  tradeInMileage?: string | null;
  notes?: string | null;
}

export function buildWhatsAppLink(payload: WhatsAppMessagePayload): string {
  const {
    leadCode,
    customerName,
    motorcycleTitle,
    motorcycleYear,
    motorcycleMileage,
    intentType,
    hasTradeIn,
    tradeInModel,
    tradeInYear,
    tradeInMileage,
    notes,
  } = payload;

  let baseMessage = '';

  if (motorcycleTitle) {
    const yearStr = motorcycleYear || 'Seminova';
    const kmStr =
      typeof motorcycleMileage === 'number'
        ? `${motorcycleMileage.toLocaleString('pt-BR')} km`
        : 'Km real periciado';

    baseMessage = `Olá! Vi a ${motorcycleTitle} - ${yearStr} - ${kmStr} no site. [Protocolo: ${leadCode}]. Meu nome é ${customerName} e quero simular uma proposta com você!`;
  } else if (intentType === 'troca_moto') {
    baseMessage = `Olá! Quero avaliar minha moto usada como entrada na troca por outra seminova na Bira Motos Belém. [Protocolo: ${leadCode}]. Meu nome é ${customerName} e quero simular uma proposta com você!`;
  } else if (intentType === 'encomenda_moto') {
    baseMessage = `Olá! Procuro uma moto seminova específica sob encomenda na Bira Motos Belém. [Protocolo: ${leadCode}]. Meu nome é ${customerName} e quero falar com um consultor!`;
  } else {
    baseMessage = `Olá! Vim pelo catálogo digital da Bira Motos Belém. [Protocolo: ${leadCode}]. Meu nome é ${customerName} e quero simular uma proposta com você!`;
  }

  const extras: string[] = [];

  if (hasTradeIn && tradeInModel) {
    const tradeYearPart = tradeInYear ? ` · Ano ${tradeInYear}` : '';
    const tradeKmPart = tradeInMileage ? ` · ${tradeInMileage} km` : '';
    extras.push(`Moto de entrada na troca: ${tradeInModel}${tradeYearPart}${tradeKmPart}`);
  }

  if (notes && notes.trim()) {
    extras.push(`Observações: ${notes.trim()}`);
  }

  const fullText =
    extras.length > 0 ? `${baseMessage}\n\n${extras.join('\n')}` : baseMessage;

  return `https://wa.me/${BIRA_OFFICIAL_PHONE}?text=${encodeURIComponent(fullText)}`;
}
