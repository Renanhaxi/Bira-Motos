import {
  Motorcycle,
  MotorcycleFilters,
} from '@/types/motorcycle';

/**
 * FLAG GLOBAL "FIOS DESENCAPADOS":
 * Altere `NEXT_PUBLIC_USE_SUPABASE=true` no `.env.local` (e descomente o bloco Supabase abaixo)
 * para migrar instantaneamente do modo Mock de Apresentação para o banco real da Bira Motos.
 */
export const USE_SUPABASE = process.env.NEXT_PUBLIC_USE_SUPABASE === 'true';

export const DEMO_ADMIN_SESSION_KEY = 'bira_demo_admin_session_v1';

const LOCAL_MOTORCYCLES_STORAGE_KEY = 'bira_motos_local_inventory_v1';

export const FALLBACK_MOTO_IMAGE =
  'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85';

/**
 * SEED MOCK OFICIAL — 6 MOTOS SEMINOVAS REAIS DO MERCADO DE BELÉM/PA
 * 100% Seminovas Revisadas · Garantia de 90 Dias Motor e Câmbio · Laudo Aprovado
 */
export const MOCK_MOTORCYCLES: Motorcycle[] = [
  {
    id: 'b1a00001-78b0-4000-8000-000000000001',
    title: 'Honda CG 160 Titan FlexOne',
    brand: 'Honda',
    model: 'CG 160 Titan',
    version: '160 Titan S / FlexOne',
    category: 'Street',
    displacement_cc: 162,
    year_fab: 2023,
    year_model: 2023,
    mileage: 14200,
    fuel_type: 'Flex',
    transmission: 'Manual 5 marchas',
    starter_type: 'Elétrica',
    braking_system: 'CBS',
    cooling: 'Ar',
    color: 'Prata Metálico com Vermelho',
    plate_end: '4',
    price: 18900,
    promotional_price: null,
    down_payment_suggested: 3900,
    installment_suggested: '48x de R$ 560',
    features: [
      'Flex',
      'Freio CBS',
      'Partida Elétrica',
      'Manual e Chave Reserva',
      'Painel Digital Blackout',
      'Rodas de Liga Leve',
      'Revisão Mecânica Completa Comprovada',
      'Garantia de 90 Dias de Motor e Câmbio',
    ],
    images: [
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1558980394-da1f85d3b540?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1568624519893-e20e63977dbd?auto=format&fit=crop&w=1200&q=85',
    ],
    is_featured: true,
    is_promotion: false,
    status: 'disponivel',
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'b1a00002-78b0-4000-8000-000000000002',
    title: 'Yamaha Fazer FZ25 Connected ABS',
    brand: 'Yamaha',
    model: 'Fazer FZ25',
    version: '250 BlueFlex Connected ABS',
    category: 'Street',
    displacement_cc: 249,
    year_fab: 2024,
    year_model: 2024,
    mileage: 5800,
    fuel_type: 'Flex',
    transmission: 'Manual 5 marchas',
    starter_type: 'Elétrica',
    braking_system: 'ABS',
    cooling: 'Ar + Radiador de Óleo',
    color: 'Azul Racing Blue',
    plate_end: '7',
    price: 24600,
    promotional_price: 23800,
    down_payment_suggested: 4800,
    installment_suggested: '48x de R$ 680',
    features: [
      'Freios ABS nas duas rodas',
      'Farol LED com DRL',
      'Único Dono',
      'Conectividade Bluetooth Y-Connect',
      'Partida Elétrica',
      'Laudo de Procedência Veicular Aprovado',
      'Revisão Mecânica Completa Comprovada',
      'Garantia de 90 Dias de Motor e Câmbio',
    ],
    images: [
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1558981001-1995369a39cd?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1568624519893-e20e63977dbd?auto=format&fit=crop&w=1200&q=85',
    ],
    is_featured: true,
    is_promotion: true,
    status: 'disponivel',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'b1a00003-78b0-4000-8000-000000000003',
    title: 'Honda PCX 160 DLX ABS',
    brand: 'Honda',
    model: 'PCX 160',
    version: 'DLX ABS Smart Key',
    category: 'Scooter',
    displacement_cc: 156,
    year_fab: 2023,
    year_model: 2023,
    mileage: 8900,
    fuel_type: 'Gasolina',
    transmission: 'CVT Automático',
    starter_type: 'Elétrica',
    braking_system: 'ABS',
    cooling: 'Líquida',
    color: 'Azul Metálico Fosco',
    plate_end: '2',
    price: 20400,
    promotional_price: null,
    down_payment_suggested: 4200,
    installment_suggested: '48x de R$ 590',
    features: [
      'Smart Key (Chave Presencial)',
      'Câmbio CVT Automático',
      'Baú sob o banco de 30L',
      'Freio ABS',
      'Controle de Tração HSTC',
      'Entrada USB-C no porta-luvas',
      'Revisão Mecânica Completa Comprovada',
      'Garantia de 90 Dias de Motor e Câmbio',
    ],
    images: [
      'https://images.unsplash.com/photo-1558980394-4c7c9299fe96?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1558980394-da1f85d3b540?auto=format&fit=crop&w=1200&q=85',
    ],
    is_featured: true,
    is_promotion: false,
    status: 'disponivel',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'b1a00004-78b0-4000-8000-000000000004',
    title: 'Honda XRE 300 Rally ABS',
    brand: 'Honda',
    model: 'XRE 300',
    version: 'Rally FlexOne ABS',
    category: 'Trail',
    displacement_cc: 291,
    year_fab: 2022,
    year_model: 2022,
    mileage: 18700,
    fuel_type: 'Flex',
    transmission: 'Manual 5 marchas',
    starter_type: 'Elétrica',
    braking_system: 'ABS',
    cooling: 'Ar',
    color: 'Vermelha e Preta',
    plate_end: '9',
    price: 29600,
    promotional_price: 28500,
    down_payment_suggested: 5800,
    installment_suggested: '48x de R$ 810',
    features: [
      'Iluminação Full LED',
      'Painel Blackout Digital',
      'Pneus Novos',
      'Revisada com Nota',
      'Freios ABS',
      'Partida Elétrica',
      'Laudo de Procedência Veicular Aprovado',
      'Garantia de 90 Dias de Motor e Câmbio',
    ],
    images: [
      'https://images.unsplash.com/photo-1558980394-da1f85d3b540?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1558981001-1995369a39cd?auto=format&fit=crop&w=1200&q=85',
    ],
    is_featured: true,
    is_promotion: true,
    status: 'disponivel',
    created_at: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 'b1a00005-78b0-4000-8000-000000000005',
    title: 'Yamaha MT-03 ABS',
    brand: 'Yamaha',
    model: 'MT-03',
    version: '321cc Master of Torque ABS',
    category: 'Naked',
    displacement_cc: 321,
    year_fab: 2023,
    year_model: 2024,
    mileage: 7400,
    fuel_type: 'Gasolina',
    transmission: 'Manual 6 marchas',
    starter_type: 'Elétrica',
    braking_system: 'ABS',
    cooling: 'Líquida',
    color: 'Cinza Storm Fluo',
    plate_end: '5',
    price: 32900,
    promotional_price: null,
    down_payment_suggested: 6900,
    installment_suggested: '48x de R$ 930',
    features: [
      'Motor 2 Cilindros (42 cv)',
      'Iluminação Full LED com Projetor',
      'Slider de proteção instalado',
      'Suspensão Dianteira Invertida (USD)',
      'Freios ABS nas duas rodas',
      'Painel Digital com Shift Light',
      'Revisão Mecânica Completa Comprovada',
      'Garantia de 90 Dias de Motor e Câmbio',
    ],
    images: [
      'https://images.unsplash.com/photo-1558981001-1995369a39cd?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1568624519893-e20e63977dbd?auto=format&fit=crop&w=1200&q=85',
    ],
    is_featured: true,
    is_promotion: false,
    status: 'disponivel',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'b1a00006-78b0-4000-8000-000000000006',
    title: 'BMW G 310 GS ABS',
    brand: 'BMW',
    model: 'G 310 GS',
    version: 'Motorrad Adventure ABS',
    category: 'Trail',
    displacement_cc: 313,
    year_fab: 2022,
    year_model: 2023,
    mileage: 12100,
    fuel_type: 'Gasolina',
    transmission: 'Manual 6 marchas',
    starter_type: 'Elétrica',
    braking_system: 'ABS',
    cooling: 'Líquida',
    color: 'Cosmic Black 3',
    plate_end: '1',
    price: 35900,
    promotional_price: 34500,
    down_payment_suggested: 7500,
    installment_suggested: '48x de R$ 980',
    features: [
      'Acelerador Eletrônico Ride-by-Wire',
      'Manetes Ajustáveis de Fábrica',
      'Impecável — Sem Detalhes',
      'Embreagem Deslizante',
      'Suspensão Invertida Dourada',
      'Conjunto Óptico Full LED',
      'Laudo de Procedência Veicular Aprovado',
      'Garantia de 90 Dias de Motor e Câmbio',
    ],
    images: [
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1558980394-da1f85d3b540?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85',
    ],
    is_featured: true,
    is_promotion: true,
    status: 'disponivel',
    created_at: new Date(Date.now() - 86400000 * 6).toISOString(),
  },
];

function readLocalInventory(): Motorcycle[] {
  if (typeof window === 'undefined') return MOCK_MOTORCYCLES;
  try {
    const raw = window.localStorage.getItem(LOCAL_MOTORCYCLES_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        LOCAL_MOTORCYCLES_STORAGE_KEY,
        JSON.stringify(MOCK_MOTORCYCLES)
      );
      return MOCK_MOTORCYCLES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : MOCK_MOTORCYCLES;
  } catch {
    return MOCK_MOTORCYCLES;
  }
}

function writeLocalInventory(motorcycles: Motorcycle[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      LOCAL_MOTORCYCLES_STORAGE_KEY,
      JSON.stringify(motorcycles)
    );
  } catch {}
}

export function applyMotorcycleFilters(
  list: Motorcycle[],
  filters?: MotorcycleFilters
): Motorcycle[] {
  if (!filters) return list;

  const filtered = list.filter((m) => {
    if (filters.brand && m.brand.toLowerCase() !== filters.brand.toLowerCase()) {
      return false;
    }

    if (filters.category && m.category !== filters.category) {
      return false;
    }

    if (filters.onlyPromotion && !m.is_promotion) {
      return false;
    }

    if (filters.displacementRange === 'ate-160' && m.displacement_cc > 165) {
      return false;
    }
    if (
      filters.displacementRange === '250-400' &&
      (m.displacement_cc < 200 || m.displacement_cc > 450)
    ) {
      return false;
    }
    if (filters.displacementRange === '500-plus' && m.displacement_cc < 500) {
      return false;
    }

    if (filters.search) {
      const q = filters.search.toLowerCase().trim();
      const matchTitle = m.title.toLowerCase().includes(q);
      const matchBrand = m.brand.toLowerCase().includes(q);
      const matchModel = m.model.toLowerCase().includes(q);
      const matchVersion = m.version.toLowerCase().includes(q);
      const matchCategory = m.category.toLowerCase().includes(q);
      const matchCc = `${m.displacement_cc}cc`.includes(q);
      if (
        !matchTitle &&
        !matchBrand &&
        !matchModel &&
        !matchVersion &&
        !matchCategory &&
        !matchCc
      ) {
        return false;
      }
    }

    return true;
  });

  const sortBy = filters.sortBy || 'destaques';

  return [...filtered].sort((a, b) => {
    const priceA = a.promotional_price || a.price;
    const priceB = b.promotional_price || b.price;

    if (sortBy === 'menor-preco') return priceA - priceB;
    if (sortBy === 'maior-preco') return priceB - priceA;
    if (sortBy === 'menor-km') return a.mileage - b.mileage;
    if (sortBy === 'mais-novas') {
      if (b.year_model !== a.year_model) return b.year_model - a.year_model;
      return a.mileage - b.mileage;
    }

    if (a.status === 'disponivel' && b.status !== 'disponivel') return -1;
    if (a.status !== 'disponivel' && b.status === 'disponivel') return 1;
    return Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured));
  });
}

/**
 * MOCK TEMPORÁRIO (FASE DE APRESENTAÇÃO/DEMO COMERCIAL BIRA MOTOS)
 * Retorna a lista de motos seminovas aplicando filtros opcionais.
 */
export async function getMotorcycles(
  filters?: MotorcycleFilters
): Promise<Motorcycle[]> {
  // --- FIOS DESENCAPADOS: PLUG SUPABASE AQUI ---
  // if (USE_SUPABASE) {
  //   const res = await fetch('/api/vehicles', { cache: 'no-store' });
  //   if (res.ok) {
  //     const json = await res.json();
  //     if (json.configured && Array.isArray(json.motorcycles)) {
  //       return applyMotorcycleFilters(json.motorcycles as Motorcycle[], filters);
  //     }
  //   }
  //   // Ou via cliente direto Supabase:
  //   // const { data, error } = await supabase
  //   //   .from('motorcycles')
  //   //   .select('*')
  //   //   .order('created_at', { ascending: false });
  //   // if (error) throw error;
  //   // return applyMotorcycleFilters(data as Motorcycle[], filters);
  // }

  const inventory = readLocalInventory();
  return applyMotorcycleFilters(inventory, filters);
}

/**
 * Busca uma motocicleta seminova específica por UUID.
 */
export async function getMotorcycleById(id: string): Promise<Motorcycle | null> {
  // --- FIOS DESENCAPADOS: PLUG SUPABASE AQUI ---
  // if (USE_SUPABASE) {
  //   const res = await fetch(`/api/vehicles/${encodeURIComponent(id)}`, { cache: 'no-store' });
  //   if (res.ok) {
  //     const json = await res.json();
  //     if (json.configured && json.motorcycle) return json.motorcycle as Motorcycle;
  //   }
  //   // Ou via cliente direto Supabase:
  //   // const { data, error } = await supabase
  //   //   .from('motorcycles')
  //   //   .select('*')
  //   //   .eq('id', id)
  //   //   .single();
  //   // if (error) return null;
  //   // return data as Motorcycle;
  // }

  const inventory = readLocalInventory();
  return inventory.find((m) => m.id === id) || null;
}

/**
 * Retorna exclusivamente as motocicletas seminovas em destaque na vitrine.
 */
export async function getFeaturedMotorcycles(): Promise<Motorcycle[]> {
  // --- FIOS DESENCAPADOS: PLUG SUPABASE AQUI ---
  // if (USE_SUPABASE) {
  //   const { data, error } = await supabase
  //     .from('motorcycles')
  //     .select('*')
  //     .eq('is_featured', true)
  //     .eq('status', 'disponivel')
  //     .order('created_at', { ascending: false });
  //   if (error) throw error;
  //   return data as Motorcycle[];
  // }

  const inventory = readLocalInventory();
  return inventory.filter((m) => m.is_featured && m.status === 'disponivel');
}

/**
 * Persistência Mock/Supabase para demonstração funcional do Painel Lojista (/admin/estoque).
 */
export async function saveMotorcycle(
  moto: Partial<Motorcycle> & {
    title: string;
    brand: string;
    model: string;
    price: number;
  }
): Promise<Motorcycle> {
  const isUpdate = Boolean(moto.id);

  if (USE_SUPABASE) {
    try {
      const res = await fetch(
        isUpdate
          ? `/api/vehicles/${encodeURIComponent(moto.id!)}`
          : '/api/vehicles',
        {
          method: isUpdate ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(moto),
        }
      );
      if (res.ok) {
        const json = await res.json();
        if (json.configured && json.motorcycle) {
          return json.motorcycle as Motorcycle;
        }
      }
    } catch {}
  }

  const list = readLocalInventory();
  if (isUpdate) {
    const updated = list.map((item) =>
      item.id === moto.id
        ? ({ ...item, ...moto, updated_at: new Date().toISOString() } as Motorcycle)
        : item
    );
    writeLocalInventory(updated);
    return updated.find((item) => item.id === moto.id)!;
  }

  const randomHex = Math.floor(100000 + Math.random() * 899999).toString();
  const newMoto: Motorcycle = {
    id: `b1a00099-78b0-4000-8000-000000${randomHex}`,
    title: moto.title,
    brand: moto.brand,
    model: moto.model,
    version: moto.version || '',
    category: moto.category || 'Street',
    displacement_cc: Number(moto.displacement_cc || 160),
    year_fab: Number(moto.year_fab || 2023),
    year_model: Number(moto.year_model || 2023),
    mileage: Number(moto.mileage || 10000),
    fuel_type: moto.fuel_type || 'Flex',
    transmission: moto.transmission || 'Manual 5 marchas',
    starter_type: moto.starter_type || 'Elétrica',
    braking_system: moto.braking_system || 'CBS',
    cooling: moto.cooling || 'Ar',
    color: moto.color || 'Preta',
    plate_end: moto.plate_end || '0',
    price: Number(moto.price),
    promotional_price: moto.promotional_price ?? null,
    down_payment_suggested: moto.down_payment_suggested ?? null,
    installment_suggested: moto.installment_suggested ?? null,
    features:
      moto.features && moto.features.length > 0
        ? moto.features
        : [
            'Partida Elétrica',
            'Revisão Mecânica Completa Comprovada',
            'Garantia de 90 Dias de Motor e Câmbio',
          ],
    images:
      moto.images && moto.images.length > 0 ? moto.images : [FALLBACK_MOTO_IMAGE],
    is_featured: Boolean(moto.is_featured),
    is_promotion: Boolean(moto.is_promotion),
    status: moto.status || 'disponivel',
    created_at: new Date().toISOString(),
  };

  list.unshift(newMoto);
  writeLocalInventory(list);
  return newMoto;
}

export async function deleteMotorcycle(id: string): Promise<boolean> {
  if (USE_SUPABASE) {
    try {
      const res = await fetch(`/api/vehicles/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        const json = await res.json();
        if (json.configured) return true;
      }
    } catch {}
  }

  const list = readLocalInventory();
  writeLocalInventory(list.filter((m) => m.id !== id));
  return true;
}
