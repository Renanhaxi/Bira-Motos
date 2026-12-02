# Bira Motos Belém — Plataforma Comercial de Seminovas (Mock-First / Plug-and-Play)

Showroom digital de alta conversão desenvolvido para apresentação comercial e operação da **Bira Motos Belém** (*Grupo Bira — Desde 1978*), localizado na **Tv. Padre Eutíquio, 2375 — Batista Campos / Jurunas, Belém - PA**.

## Destaques da Arquitetura "Fios Desencapados"

1. **100% Funcional Sem Banco Ativo (Fase Demo Comercial / Vercel):**
   - Opera nativamente com `NEXT_PUBLIC_USE_SUPABASE=false` usando a camada de serviço isolada em `src/lib/data/motorcycles.ts` e `src/lib/data/leads.ts`.
   - Geração imediata de protocolo único `BIRA-XXXX` com persistência temporária em `localStorage` e redirecionamento para o WhatsApp oficial `(91) 99312-1999`.
2. **Ativação do Supabase com 1 Clique (Pós-Aprovação):**
   - Execute o script `database.sql` no SQL Editor do Supabase (cria `motorcycles`, `leads`, triggers de auditoria, políticas RLS, bucket `moto-images` e seed inicial).
   - Altere `NEXT_PUBLIC_USE_SUPABASE=true` no `.env.local` / Vercel e preencha `SUPABASE_URL`, `SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY`.

## Execução Local

```bash
npm install
npm run dev
```
