import { NextRequest, NextResponse } from 'next/server';
import { getServerSupabase, verifyAdminRequest } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const supabase = getServerSupabase();
  if (!supabase) {
    return NextResponse.json({ configured: false, motorcycles: null });
  }

  const { data, error } = await supabase
    .from('motorcycles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Supabase GET /motorcycles error:', error.message);
    return NextResponse.json(
      { configured: true, error: error.message, motorcycles: null },
      { status: 500 }
    );
  }

  return NextResponse.json({ configured: true, motorcycles: data || [] });
}

export async function POST(request: NextRequest) {
  const auth = await verifyAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const supabase = getServerSupabase();
  if (!supabase) {
    return NextResponse.json({ configured: false, motorcycle: null });
  }

  try {
    const body = await request.json();

    const insertPayload = {
      title: String(body.title || '').trim(),
      brand: String(body.brand || '').trim(),
      model: String(body.model || '').trim(),
      version: body.version ? String(body.version).trim() : '',
      category: body.category || 'Street',
      displacement_cc: Number(body.displacement_cc || 160),
      year_fab: Number(body.year_fab),
      year_model: Number(body.year_model),
      mileage: Number(body.mileage || 0),
      fuel_type: body.fuel_type || 'Flex',
      transmission: body.transmission || 'Manual 5 marchas',
      starter_type: body.starter_type || 'Elétrica',
      braking_system: body.braking_system || 'CBS',
      cooling: body.cooling || 'Ar',
      color: body.color || null,
      plate_end: body.plate_end ? String(body.plate_end).slice(0, 2) : null,
      price: Number(body.price),
      promotional_price: body.promotional_price
        ? Number(body.promotional_price)
        : null,
      down_payment_suggested: body.down_payment_suggested
        ? Number(body.down_payment_suggested)
        : null,
      installment_suggested: body.installment_suggested || null,
      features: Array.isArray(body.features) ? body.features : [],
      images: Array.isArray(body.images) ? body.images : [],
      is_featured: Boolean(body.is_featured),
      is_promotion: Boolean(body.is_promotion),
      status: body.status || 'disponivel',
    };

    const { data, error } = await supabase
      .from('motorcycles')
      .insert([insertPayload])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { configured: true, motorcycle: data },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Erro ao cadastrar motocicleta.' },
      { status: 500 }
    );
  }
}
