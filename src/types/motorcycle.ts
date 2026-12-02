export type MotorcycleCategory =
  | 'Scooter'
  | 'Street'
  | 'Trail'
  | 'Naked'
  | 'Custom'
  | 'Esportiva';

export type MotorcycleStatus = 'disponivel' | 'reservado' | 'vendido';

export type DisplacementRangeFilter = '' | 'ate-160' | '250-400' | '500-plus';

export type MotorcycleSortOption =
  | 'destaques'
  | 'menor-preco'
  | 'maior-preco'
  | 'menor-km'
  | 'mais-novas';

/**
 * Contrato de Dados espelhado 1:1 com a tabela `public.motorcycles` no Supabase.
 * Arquitetura Fios Desencapados — Bira Motos Belém (100% Seminovas).
 */
export interface Motorcycle {
  id: string;
  title: string;
  brand: string;
  model: string;
  version: string;
  category: MotorcycleCategory;
  displacement_cc: number;
  year_fab: number;
  year_model: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  starter_type: string;
  braking_system: string;
  cooling: string;
  color: string;
  plate_end?: string;
  price: number;
  promotional_price?: number | null;
  down_payment_suggested?: number | null;
  installment_suggested?: string | null;
  features: string[];
  images: string[];
  is_featured: boolean;
  is_promotion: boolean;
  status: MotorcycleStatus;
  created_at: string;
  updated_at?: string;
}

export interface MotorcycleFilters {
  brand?: string;
  category?: MotorcycleCategory | '';
  displacementRange?: DisplacementRangeFilter;
  search?: string;
  onlyPromotion?: boolean;
  sortBy?: MotorcycleSortOption;
}
