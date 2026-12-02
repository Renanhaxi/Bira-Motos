/**
 * Arquitetura "Fios Desencapados" — Bira Motos Belém:
 * Nenhuma credencial sensível do Supabase é exposta no navegador.
 * Na Fase Mock-First (`NEXT_PUBLIC_USE_SUPABASE=false`), o site opera 100% independente de banco.
 * Quando ativado (`NEXT_PUBLIC_USE_SUPABASE=true`), toda comunicação ocorre via rotas `/api/*`.
 */
export const ZERO_CLIENT_EXPOSURE = true;
