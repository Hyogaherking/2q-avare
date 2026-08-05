# CLAUDE.md

Contexto do projeto para o Claude Code. Leia antes de alterar qualquer coisa.

## O que é

Landing page institucional e evangelística da **2ª Igreja do Evangelho Quadrangular de Avaré**.
Site de página única (mais a rota `/privacidade`), em português do Brasil, tema escuro fixo.

Objetivos, em ordem de prioridade: apresentar Jesus de forma bíblica e acolhedora, reduzir o medo
de quem nunca entrou numa igreja, levar a pessoa a visitar um culto, receber pedidos de oração e
abrir contato por WhatsApp.

## Comandos

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # tsc --noEmit
npm run lint       # ESLint
npm run build      # tsc -b && vite build -> dist/
npm run preview

npx vite build --config vite.config.preview.ts   # HTML único em dist-preview/, abre sem servidor
```

Antes de encerrar qualquer tarefa: rode `npm run typecheck` **e** `npm run lint`. Ambos passam
limpos hoje; mantenha assim.

## Stack

React 18 · Vite 5 · TypeScript (strict) · Tailwind CSS 3 · Framer Motion · GSAP · hls.js ·
React Router 6 · lucide-react · tailwindcss-animate.

Alias `@/` aponta para `src/`.

## Regras do projeto

Estas não são preferências de estilo. São regras de conteúdo e de confiança:

1. **Nunca invente dados sobre a igreja.** Nome de pastor, número de membros, telefone, ministério,
   evento, testemunho: só entra o que a liderança confirmou. Na dúvida, use placeholder visível.
2. **Nenhum link fictício.** Contatos e redes vêm do `.env`. Campo vazio = elemento não renderizado.
   Ver `src/lib/env.ts` e `src/data/church.ts`.
3. **Testemunhos** só aparecem com `authorized: true`. Lista vazia esconde a seção inteira.
   O mesmo vale para ministérios e eventos.
4. **Fotos**: apenas imagens reais da igreja. Não alterar rostos, não gerar rostos, não criar
   multidões, não usar banco de imagens. Sem arquivo, o site mostra `MediaPlaceholder`.
5. **Pedidos de oração são dados sensíveis.** Nunca exibir publicamente, nunca salvar no navegador,
   nunca enviar o conteúdo para analytics. Ver `src/lib/analytics.ts`.
6. **Tom de voz**: acolhedor, bíblico, direto, esperançoso. Sem medo, culpa, urgência artificial,
   promessa de milagre ou linguagem manipulativa. Sem excesso de emojis e exclamações.
7. **Dados fora dos componentes.** Tudo que muda (horário, endereço, evento, ministério, FAQ)
   mora em `src/data/`. Se você está escrevendo um horário dentro de um `.tsx`, está errado.
8. **Acessibilidade não é opcional.** Alvo de toque ≥ 44px, foco visível, `aria-label` em ícone
   funcional, `aria-hidden` em ícone decorativo, `alt` descritivo, modal com focus trap e Esc.
9. **`prefers-reduced-motion`** desliga loading screen, marquee, parallax e animações contínuas.
10. **Sem `any`** e sem `console.log` (o ESLint barra os dois).

## Mapa do código

```
src/
├── data/        Fonte única de verdade: church, services, events, ministries, testimonials,
│                beliefs, faq, gallery, navigation, privacy
├── lib/         schedule (próximo culto no fuso America/Sao_Paulo), calendar (.ics + Google),
│                share (Web Share + fallback), api (grava no Supabase), supabase (cliente),
│                adminAuth (sessão do painel), adminData (leitura/atualização dos pedidos),
│                analytics (com consentimento), env, utils, site-ui (contexto dos modais), router
├── hooks/       useNextService, usePrefersReducedMotion, useFocusTrap, useScrollLock,
│                useSessionFlag, useNoIndex
├── components/
│   ├── ui/       GradientButton, SectionHeader, AnimatedBorder, VideoBackground, Marquee,
│   │             Modal, Lightbox, MediaPlaceholder, Logo, Reveal
│   ├── layout/   Navbar, MobileMenu, LoadingScreen, FooterVideo, WhatsAppButton,
│   │             MobileActionBar, CookieConsent, PrivacyModal
│   ├── sections/ Hero, WelcomeStatement, Jesus, FirstVisit, Services, NextServiceCard,
│   │             AboutChurch, Beliefs, Mission, Gallery, Testimonies, Events, Ministries,
│   │             VisitPlanner, Prayer, Location
│   └── forms/    VisitPlannerForm, PrayerRequestForm, Field, Checkbox, FormStatus
├── pages/       HomePage (lazy nas seções abaixo da dobra), PrivacyPage, NotFoundPage
│   └── admin/   AdminLoginPage, AdminDashboardPage, RequireAdminAuth (painel restrito, `/admin`)
└── types/       Service, ChurchEvent, Ministry, Testimonial, Belief, FaqItem, GalleryItem…
```

`supabase/schema.sql` e `supabase/functions/notify-new-submission/` ficam fora de `src/` —
são o schema do banco e a função de e-mail, aplicados direto no painel do Supabase (não fazem
parte do build do Vite). Setup completo em `docs/PAINEL-ADMINISTRATIVO.md`.

## Detalhes que costumam pegar

- **Próximo culto**: `src/lib/schedule.ts` calcula no fuso `America/Sao_Paulo` usando
  `Intl.DateTimeFormat`, sem biblioteca de datas. Estados: `live`, `today`, `tomorrow`,
  `upcoming`. Se mexer aqui, teste virada de dia, culto em andamento e culto já encerrado.
- **`weekday`** segue o padrão JavaScript: 0 = domingo … 6 = sábado.
- **Vídeo do hero**: HLS (`VITE_HERO_HLS_URL`) → MP4 local → imagem → placeholder. Sempre mudo.
  Pula o vídeo em `saveData`, 2G/3G ou `prefers-reduced-motion`.
- **Formulários**: `src/lib/api.ts` grava direto nas tabelas `prayer_requests`/`visit_requests`
  do Supabase (`src/lib/supabase.ts`). Sem `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY`, o envio
  é simulado em dev e desativado em produção. Têm honeypot, trava de envio duplicado e validação.
  RLS garante que o site só consegue inserir — ler e atualizar exige login de admin
  (`supabase/schema.sql`).
- **Painel administrativo** (`/admin`): login com Supabase Auth, protegido por `RequireAdminAuth`.
  Só usuários cadastrados em `admin_users` enxergam os pedidos. Não faz parte do layout público
  (sem navbar/rodapé) e está fora do índice de busca (`useNoIndex`, `robots.txt`). Notificação por
  e-mail é opcional, via Edge Function + Resend — sem configurar, os pedidos só aparecem no painel.
- **Router**: `BrowserRouter` normalmente, `HashRouter` sob protocolo `file:` (build de preview).
- **JSON-LD**: `src/components/SeoJsonLd.tsx` gera Church/PlaceOfWorship/Organization/Event a
  partir de `src/data/`. Não duplique horários lá.

## Pendências conhecidas

- `VITE_WHATSAPP_NUMBER` vazio no `.env` — sem ele o botão de WhatsApp não aparece.
- Alguns espaços de foto ainda não têm imagem real (Crianças, Serviço na galeria) — ver
  `public/media/README.md`.
- `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` ainda não configuradas neste ambiente — sem elas,
  os formulários não gravam em lugar nenhum e o painel `/admin` não autentica. Setup em
  `docs/PAINEL-ADMINISTRATIVO.md`.
- Notificação por e-mail (Edge Function `notify-new-submission`) ainda não implantada — precisa
  do CLI do Supabase e de uma chave da Resend, ambos passo a passo no mesmo doc.
- Domínio provisório em `index.html`, `public/robots.txt` e `public/sitemap.xml`.
