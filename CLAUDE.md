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
│                share (Web Share + fallback), api (POST dos formulários), analytics (com
│                consentimento), env, utils, site-ui (contexto dos modais), router
├── hooks/       useNextService, usePrefersReducedMotion, useFocusTrap, useScrollLock,
│                useSessionFlag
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
└── types/       Service, ChurchEvent, Ministry, Testimonial, Belief, FaqItem, GalleryItem…
```

## Detalhes que costumam pegar

- **Próximo culto**: `src/lib/schedule.ts` calcula no fuso `America/Sao_Paulo` usando
  `Intl.DateTimeFormat`, sem biblioteca de datas. Estados: `live`, `today`, `tomorrow`,
  `upcoming`. Se mexer aqui, teste virada de dia, culto em andamento e culto já encerrado.
- **`weekday`** segue o padrão JavaScript: 0 = domingo … 6 = sábado.
- **Vídeo do hero**: HLS (`VITE_HERO_HLS_URL`) → MP4 local → imagem → placeholder. Sempre mudo.
  Pula o vídeo em `saveData`, 2G/3G ou `prefers-reduced-motion`.
- **Formulários**: `POST {VITE_API_URL}/visita` e `/oracao`. Sem `VITE_API_URL`, o envio é
  simulado em dev e desativado em produção. Têm honeypot, trava de envio duplicado e validação.
- **Router**: `BrowserRouter` normalmente, `HashRouter` sob protocolo `file:` (build de preview).
- **JSON-LD**: `src/components/SeoJsonLd.tsx` gera Church/PlaceOfWorship/Organization/Event a
  partir de `src/data/`. Não duplique horários lá.

## Pendências conhecidas

- `VITE_WHATSAPP_NUMBER` vazio no `.env` — sem ele o botão de WhatsApp não aparece.
- Fotos e vídeos reais ainda não adicionados (ver `public/media/README.md`).
- `VITE_API_URL` sem endpoint — os formulários ainda não entregam em lugar nenhum.
- Domínio provisório em `index.html`, `public/robots.txt` e `public/sitemap.xml`.
