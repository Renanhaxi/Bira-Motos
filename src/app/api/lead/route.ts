import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { getServerSupabase } from '@/lib/supabase/server';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function generateSecureLeadCode(): string {
  const num = crypto.randomInt(1000, 9999);
  return `BIRA-${num}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || '').trim().slice(0, 120);
    const phone = String(body.phone || '').trim().slice(0, 30);

    if (!name || phone.replace(/\D/g, '').length < 10) {
      return NextResponse.json(
        { error: 'Nome e WhatsApp válido são obrigatórios.' },
        { status: 400 }
      );
    }

    const lead_code =
      body.lead_code && String(body.lead_code).startsWith('BIRA-')
        ? String(body.lead_code).slice(0, 20)
        : generateSecureLeadCode();

    const forwardedFor = request.headers.get('x-forwarded-for') || 'local';
    const ip_hash = crypto
      .createHash('sha256')
      .update(`bira-salt:${forwardedFor.split(',')[0]}`)
      .digest('hex')
      .slice(0, 24);

    const supabase = getServerSupabase();

    if (supabase) {
      const validUuid =
        body.motorcycle_id && UUID_REGEX.test(String(body.motorcycle_id))
          ? String(body.motorcycle_id)
          : null;

      const insertPayload = {
        lead_code,
        name,
        phone,
        intent_type: String(body.intent_type || 'compra_seminova').slice(0, 50),
        motorcycle_id: validUuid,
        motorcycle_title: body.motorcycle_title
          ? String(body.motorcycle_title).slice(0, 150)
          : null,
        motorcycle_year: body.motorcycle_year
          ? String(body.motorcycle_year).slice(0, 20)
          : null,
        motorcycle_mileage:
          typeof body.motorcycle_mileage === 'number'
            ? body.motorcycle_mileage
            : null,
        motorcycle_price: body.motorcycle_price
          ? Number(body.motorcycle_price)
          : null,
        has_trade_in: Boolean(body.has_trade_in),
        trade_in_model: body.trade_in_model
          ? String(body.trade_in_model).slice(0, 120)
          : null,
        trade_in_year: body.trade_in_year
          ? String(body.trade_in_year).slice(0, 20)
          : null,
        trade_in_mileage: body.trade_in_mileage
          ? String(body.trade_in_mileage).slice(0, 30)
          : null,
        notes: body.notes ? String(body.notes).slice(0, 1000) : null,
        utm_source: body.utms?.utm_source
          ? String(body.utms.utm_source).slice(0, 100)
          : null,
        utm_medium: body.utms?.utm_medium
          ? String(body.utms.utm_medium).slice(0, 100)
          : null,
        utm_campaign: body.utms?.utm_campaign
          ? String(body.utms.utm_campaign).slice(0, 100)
          : null,
        utm_term: body.utms?.utm_term
          ? String(body.utms.utm_term).slice(0, 100)
          : null,
        referrer: body.utms?.referrer
          ? String(body.utms.referrer).slice(0, 255)
          : null,
        ip_hash,
        status: 'novo',
        commission_status: 'pendente',
        commission_value: 350.0,
      };

      const { data, error } = await supabase
        .from('leads')
        .insert([insertPayload])
        .select()
        .single();

      if (!error && data) {
        return NextResponse.json(
          { configured: true, success: true, lead: data },
          { status: 201 }
        );
      }

      console.error('Supabase POST /api/lead error:', error?.message);
    }

    return NextResponse.json(
      {
        configured: false,
        success: true,
        lead: {
          id: `bira-lead-${Date.now()}`,
          lead_code,
          name,
          phone,
          intent_type: body.intent_type || 'compra_seminova',
          motorcycle_id: body.motorcycle_id || null,
          motorcycle_title: body.motorcycle_title || null,
          motorcycle_year: body.motorcycle_year || null,
          motorcycle_mileage: body.motorcycle_mileage ?? null,
          motorcycle_price: body.motorcycle_price ?? null,
          has_trade_in: Boolean(body.has_trade_in),
          trade_in_model: body.trade_in_model || null,
          trade_in_year: body.trade_in_year || null,
          trade_in_mileage: body.trade_in_mileage || null,
          notes: body.notes || null,
          utm_source: body.utms?.utm_source || null,
          utm_medium: body.utms?.utm_medium || null,
          utm_campaign: body.utms?.utm_campaign || null,
          utm_term: body.utms?.utm_term || null,
          referrer: body.utms?.referrer || null,
          status: 'novo',
          commission_status: 'pendente',
          commission_value: 350.0,
          created_at: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('API Lead Error:', error);
    return NextResponse.json(
      { error: 'Erro interno ao processar protocolo BIRA.' },
      { status: 500 }
    );
  }
}
