-- ============================================================================
-- BIRA MOTOS BELÉM — SCRIPT COMPLETO DE PRONTIDÃO SUPABASE (ARQUITETURA PLUG-AND-PLAY)
-- Grupo Bira (Desde 1978) · Tv. Padre Eutíquio, 2375 — Batista Campos / Jurunas, Belém - PA
-- Como ativar quando o projeto for aprovado:
-- 1. Cole todo este script no SQL Editor do Supabase e clique em "Run".
-- 2. Configure SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY e
--    NEXT_PUBLIC_USE_SUPABASE=true no arquivo .env.local / Vercel.
-- ============================================================================

-- 1. EXTENSÕES
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 2. TABELA DE MOTOCICLETAS SEMINOVAS (public.motorcycles)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.motorcycles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(150) NOT NULL,
    brand VARCHAR(80) NOT NULL,
    model VARCHAR(80) NOT NULL,
    version VARCHAR(100) DEFAULT '',
    category VARCHAR(40) NOT NULL DEFAULT 'Street'
        CHECK (category IN ('Scooter', 'Street', 'Trail', 'Naked', 'Custom', 'Esportiva')),
    displacement_cc INT NOT NULL CHECK (displacement_cc > 0),
    year_fab INT NOT NULL,
    year_model INT NOT NULL,
    mileage INT NOT NULL DEFAULT 0 CHECK (mileage >= 0),
    fuel_type VARCHAR(30) DEFAULT 'Flex',
    transmission VARCHAR(50) DEFAULT 'Manual 5 marchas',
    starter_type VARCHAR(40) DEFAULT 'Elétrica',
    braking_system VARCHAR(50) DEFAULT 'CBS',
    cooling VARCHAR(50) DEFAULT 'Ar',
    color VARCHAR(60),
    plate_end VARCHAR(2),
    price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
    promotional_price NUMERIC(12,2) CHECK (promotional_price IS NULL OR promotional_price >= 0),
    down_payment_suggested NUMERIC(12,2),
    installment_suggested VARCHAR(100),
    features TEXT[] DEFAULT '{}',
    images TEXT[] NOT NULL DEFAULT '{}',
    is_featured BOOLEAN DEFAULT false,
    is_promotion BOOLEAN DEFAULT false,
    status VARCHAR(30) DEFAULT 'disponivel'
        CHECK (status IN ('disponivel', 'reservado', 'vendido')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_motorcycles_status ON public.motorcycles(status);
CREATE INDEX IF NOT EXISTS idx_motorcycles_category ON public.motorcycles(category);
CREATE INDEX IF NOT EXISTS idx_motorcycles_displacement ON public.motorcycles(displacement_cc);
CREATE INDEX IF NOT EXISTS idx_motorcycles_brand ON public.motorcycles(brand);
CREATE INDEX IF NOT EXISTS idx_motorcycles_created_at ON public.motorcycles(created_at DESC);

-- Trigger para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_motorcycles_updated_at ON public.motorcycles;
CREATE TRIGGER trg_motorcycles_updated_at
BEFORE UPDATE ON public.motorcycles
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 3. TABELA DE LEADS & AUDITORIA DE PROTOCOLOS BIRA-XXXX (public.leads)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    motorcycle_id UUID REFERENCES public.motorcycles(id) ON DELETE SET NULL,
    lead_code VARCHAR(30) UNIQUE NOT NULL, -- Formato: BIRA-XXXX
    name VARCHAR(120) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    intent_type VARCHAR(50) DEFAULT 'compra_seminova',
    motorcycle_title VARCHAR(150),
    motorcycle_year VARCHAR(20),
    motorcycle_mileage INT,
    motorcycle_price NUMERIC(12,2),
    has_trade_in BOOLEAN DEFAULT false,
    trade_in_model VARCHAR(120),
    trade_in_year VARCHAR(20),
    trade_in_mileage VARCHAR(30),
    notes TEXT,
    utm_source VARCHAR(100),
    utm_medium VARCHAR(100),
    utm_campaign VARCHAR(100),
    utm_term VARCHAR(100),
    referrer VARCHAR(255),
    ip_hash VARCHAR(64),
    status VARCHAR(30) DEFAULT 'novo'
        CHECK (status IN ('novo', 'em_negociacao', 'fechado', 'perdido')),
    commission_status VARCHAR(30) DEFAULT 'pendente'
        CHECK (commission_status IN ('pendente', 'confirmada', 'paga', 'recusada')),
    commission_value NUMERIC(10,2) DEFAULT 350.00 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_leads_code ON public.leads(lead_code);
CREATE INDEX IF NOT EXISTS idx_leads_commission ON public.leads(commission_status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads(created_at DESC);

-- Blindagem Anti-Fraude: Impede alteração do protocolo BIRA-XXXX ou data original do lead
CREATE OR REPLACE FUNCTION public.protect_lead_audit_fields()
RETURNS TRIGGER AS $$
BEGIN
    NEW.lead_code := OLD.lead_code;
    NEW.created_at := OLD.created_at;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_protect_lead_audit ON public.leads;
CREATE TRIGGER trg_protect_lead_audit
BEFORE UPDATE ON public.leads
FOR EACH ROW EXECUTE FUNCTION public.protect_lead_audit_fields();

-- ============================================================================
-- 4. SEGURANÇA ROW LEVEL SECURITY (RLS)
-- ============================================================================
ALTER TABLE public.motorcycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Políticas de Motos Seminovas
DROP POLICY IF EXISTS "Leitura pública de motos seminovas" ON public.motorcycles;
CREATE POLICY "Leitura pública de motos seminovas"
ON public.motorcycles FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Gestão de motos apenas admin Bira Motos" ON public.motorcycles;
CREATE POLICY "Gestão de motos apenas admin Bira Motos"
ON public.motorcycles FOR ALL
TO authenticated
USING (true) WITH CHECK (true);

-- Políticas de Leads (Inserção pública; leitura e conciliação restritas ao lojista autenticado)
DROP POLICY IF EXISTS "Inserção pública de leads Bira Motos" ON public.leads;
CREATE POLICY "Inserção pública de leads Bira Motos"
ON public.leads FOR INSERT
WITH CHECK (true);

DROP POLICY IF EXISTS "Leitura de leads apenas admin Bira Motos" ON public.leads;
CREATE POLICY "Leitura de leads apenas admin Bira Motos"
ON public.leads FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Atualização de status de lead apenas admin Bira Motos" ON public.leads;
CREATE POLICY "Atualização de status de lead apenas admin Bira Motos"
ON public.leads FOR UPDATE
TO authenticated
USING (true) WITH CHECK (true);

-- ============================================================================
-- 5. STORAGE BUCKET PARA FOTOS DAS MOTOS (moto-images)
-- ============================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'moto-images',
    'moto-images',
    true,
    8388608, -- 8MB por imagem
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Visualização pública das fotos Bira Motos" ON storage.objects;
CREATE POLICY "Visualização pública das fotos Bira Motos"
ON storage.objects FOR SELECT
USING (bucket_id = 'moto-images');

DROP POLICY IF EXISTS "Upload de fotos restrito a admin Bira Motos" ON storage.objects;
CREATE POLICY "Upload de fotos restrito a admin Bira Motos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'moto-images');

DROP POLICY IF EXISTS "Exclusão de fotos restrita a admin Bira Motos" ON storage.objects;
CREATE POLICY "Exclusão de fotos restrita a admin Bira Motos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'moto-images');

-- ============================================================================
-- 6. SEED INICIAL — 6 MOTOS SEMINOVAS REAIS EM BELÉM/PA
-- ============================================================================
INSERT INTO public.motorcycles (
    title, brand, model, version, category, displacement_cc,
    year_fab, year_model, mileage, fuel_type, transmission,
    starter_type, braking_system, cooling, color, plate_end,
    price, promotional_price, down_payment_suggested, installment_suggested,
    features, images, is_featured, is_promotion, status
)
SELECT * FROM (VALUES
    (
        'Honda CG 160 Titan FlexOne', 'Honda', 'CG 160 Titan', '160 Titan S / FlexOne',
        'Street', 162, 2023, 2023, 14200, 'Flex', 'Manual 5 marchas',
        'Elétrica', 'CBS', 'Ar', 'Prata Metálico com Vermelho', '4',
        18900.00, NULL::numeric, 3900.00, '48x de R$ 560',
        ARRAY['Flex', 'Freio CBS', 'Partida Elétrica', 'Manual e Chave Reserva', 'Painel Digital Blackout', 'Revisão Mecânica Completa Comprovada', 'Garantia de 90 Dias de Motor e Câmbio'],
        ARRAY[
            'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85',
            'https://images.unsplash.com/photo-1558980394-da1f85d3b540?auto=format&fit=crop&w=1200&q=85'
        ],
        true, false, 'disponivel'
    ),
    (
        'Yamaha Fazer FZ25 Connected ABS', 'Yamaha', 'Fazer FZ25', '250 BlueFlex Connected ABS',
        'Street', 249, 2024, 2024, 5800, 'Flex', 'Manual 5 marchas',
        'Elétrica', 'ABS', 'Ar + Radiador de Óleo', 'Azul Racing Blue', '7',
        24600.00, 23800.00, 4800.00, '48x de R$ 680',
        ARRAY['Freios ABS nas duas rodas', 'Farol LED com DRL', 'Único Dono', 'Conectividade Bluetooth Y-Connect', 'Laudo de Procedência Veicular Aprovado', 'Garantia de 90 Dias de Motor e Câmbio'],
        ARRAY[
            'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=85',
            'https://images.unsplash.com/photo-1558981001-1995369a39cd?auto=format&fit=crop&w=1200&q=85'
        ],
        true, true, 'disponivel'
    ),
    (
        'Honda PCX 160 DLX ABS', 'Honda', 'PCX 160', 'DLX ABS Smart Key',
        'Scooter', 156, 2023, 2023, 8900, 'Gasolina', 'CVT Automático',
        'Elétrica', 'ABS', 'Líquida', 'Azul Metálico Fosco', '2',
        20400.00, NULL::numeric, 4200.00, '48x de R$ 590',
        ARRAY['Smart Key', 'Câmbio CVT Automático', 'Baú sob o banco', 'Freio ABS', 'Controle de Tração HSTC', 'Garantia de 90 Dias de Motor e Câmbio'],
        ARRAY[
            'https://images.unsplash.com/photo-1558980394-4c7c9299fe96?auto=format&fit=crop&w=1200&q=85',
            'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85'
        ],
        true, false, 'disponivel'
    ),
    (
        'Honda XRE 300 Rally ABS', 'Honda', 'XRE 300', 'Rally FlexOne ABS',
        'Trail', 291, 2022, 2022, 18700, 'Flex', 'Manual 5 marchas',
        'Elétrica', 'ABS', 'Ar', 'Vermelha e Preta', '9',
        29600.00, 28500.00, 5800.00, '48x de R$ 810',
        ARRAY['Full LED', 'Painel Blackout', 'Pneus Novos', 'Revisada', 'Freios ABS', 'Laudo de Procedência Veicular Aprovado'],
        ARRAY[
            'https://images.unsplash.com/photo-1558980394-da1f85d3b540?auto=format&fit=crop&w=1200&q=85',
            'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85'
        ],
        true, true, 'disponivel'
    ),
    (
        'Yamaha MT-03 ABS', 'Yamaha', 'MT-03', '321cc Master of Torque ABS',
        'Naked', 321, 2023, 2024, 7400, 'Gasolina', 'Manual 6 marchas',
        'Elétrica', 'ABS', 'Líquida', 'Cinza Storm Fluo', '5',
        32900.00, NULL::numeric, 6900.00, '48x de R$ 930',
        ARRAY['2 Cilindros (42 cv)', 'Iluminação Full LED', 'Slider de proteção', 'Suspensão Invertida USD', 'Revisão Mecânica Completa Comprovada'],
        ARRAY[
            'https://images.unsplash.com/photo-1558981001-1995369a39cd?auto=format&fit=crop&w=1200&q=85',
            'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=85'
        ],
        true, false, 'disponivel'
    ),
    (
        'BMW G 310 GS ABS', 'BMW', 'G 310 GS', 'Motorrad Adventure ABS',
        'Trail', 313, 2022, 2023, 12100, 'Gasolina', 'Manual 6 marchas',
        'Elétrica', 'ABS', 'Líquida', 'Cosmic Black 3', '1',
        35900.00, 34500.00, 7500.00, '48x de R$ 980',
        ARRAY['Acelerador Eletrônico', 'Manetes Ajustáveis', 'Impecável', 'Embreagem Deslizante', 'Garantia de 90 Dias de Motor e Câmbio'],
        ARRAY[
            'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85',
            'https://images.unsplash.com/photo-1558980394-da1f85d3b540?auto=format&fit=crop&w=1200&q=85'
        ],
        true, true, 'disponivel'
    )
) AS seed_data(
    title, brand, model, version, category, displacement_cc,
    year_fab, year_model, mileage, fuel_type, transmission,
    starter_type, braking_system, cooling, color, plate_end,
    price, promotional_price, down_payment_suggested, installment_suggested,
    features, images, is_featured, is_promotion, status
)
WHERE NOT EXISTS (SELECT 1 FROM public.motorcycles LIMIT 1);
