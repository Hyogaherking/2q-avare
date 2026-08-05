# 2ª Igreja do Evangelho Quadrangular de Avaré — Landing Page

Site institucional e evangelístico da **2ª Igreja do Evangelho Quadrangular de Avaré**.
Construído em React + Vite + TypeScript, tema escuro, foco em acolhimento, clareza e conversão.

> Rua Zico de Castro, 309 — Jardim Paulistano, Avaré — SP, CEP 18700-050
> Cultos: quarta-feira, às 20h • domingo, às 19h

---

## Sumário

- [Atalhos de um clique (Windows)](#atalhos-de-um-clique-windows)
- [Ver o site agora, sem instalar nada](#ver-o-site-agora-sem-instalar-nada)
- [Como rodar](#como-rodar)
- [Onde alterar cada informação](#onde-alterar-cada-informação)
- [Fotos e vídeos](#fotos-e-vídeos)
- [Formulários e backend](#formulários-e-backend)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Acessibilidade](#acessibilidade)
- [Performance](#performance)
- [SEO e dados estruturados](#seo-e-dados-estruturados)
- [Privacidade e LGPD](#privacidade-e-lgpd)
- [Publicação](#publicação)

---

## Atalhos de um clique (Windows)

Dois arquivos na raiz do projeto resolvem o dia a dia sem você precisar decorar comandos:

| Arquivo | O que faz |
|---|---|
| `RODAR-SITE.bat` | Confere o Node.js, instala as dependências se faltarem, cria o `.env` se não existir, sobe o servidor e abre `http://localhost:5173` no navegador |
| `INSTALAR-CLAUDE-CODE.bat` | Instala o Claude Code (script oficial da Anthropic) se ainda não estiver instalado e o abre já dentro desta pasta |

Basta dar dois cliques. Se o Node.js não estiver instalado, o script avisa e indica onde baixar.

---

## Ver o site agora, sem instalar nada

Abra o arquivo **`2q-avare-PREVIEW.html`** (na mesma pasta deste projeto) com dois cliques.
É o site inteiro em um único arquivo, com CSS e JavaScript embutidos — funciona direto do disco,
sem servidor e sem Node.js instalado.

Limitações dessa versão: as rotas usam `#` na URL, o envio dos formulários fica desativado
(não há endpoint) e as fotos ainda são os placeholders. Serve para avaliar layout, textos,
animações e responsividade.

Para gerar esse arquivo de novo depois de qualquer alteração:

```bash
npx vite build --config vite.config.preview.ts
# resultado em dist-preview/index.html
```

---

## Como rodar

Requer Node.js 18 ou superior.

```bash
npm install
copy .env.example .env   # no Windows (no macOS/Linux use: cp .env.example .env)
npm run dev              # http://localhost:5173
```

> Já existe uma pasta `node_modules` neste projeto, com os pacotes baixados.
> Rode `npm install` uma vez na sua máquina mesmo assim: é rápido (os pacotes já estão em cache)
> e é o que cria os atalhos que o `npm run dev` precisa no Windows.
> Se der qualquer erro, apague a pasta `node_modules` e rode `npm install` de novo.

Outros comandos:

```bash
npm run typecheck   # verificação de tipos
npm run lint        # ESLint
npm run build       # build de produção em dist/
npm run preview     # serve o build localmente
```

---

## Onde alterar cada informação

Nada de dado da igreja está espalhado pelos componentes. Tudo vive em `src/data/` e no `.env`.

| O que mudar | Arquivo |
|---|---|
| Nome, endereço, CEP, links de mapa, mensagens do WhatsApp | `src/data/church.ts` |
| Horários dos cultos, duração, descrição | `src/data/services.ts` |
| Eventos especiais da agenda | `src/data/events.ts` |
| Ministérios | `src/data/ministries.ts` |
| Testemunhos | `src/data/testimonials.ts` |
| Cards de crenças e pilares da missão | `src/data/beliefs.ts` |
| Dúvidas de quem visita pela primeira vez | `src/data/faq.ts` |
| Galeria de momentos | `src/data/gallery.ts` |
| Itens do menu | `src/data/navigation.ts` |
| Texto da política de privacidade | `src/data/privacy.ts` |
| WhatsApp, redes sociais, endpoint, analytics | `.env` |

### Trocar o horário de um culto

Em `src/data/services.ts`, ajuste `weekday` (0 = domingo … 6 = sábado), `hour`, `minute` e
`timeLabel`. O aviso de "próximo culto" na home, o link de calendário e o `.ics` se atualizam
sozinhos — o cálculo usa o fuso `America/Sao_Paulo` (`src/lib/schedule.ts`).

### Adicionar um evento

Descomente o modelo em `src/data/events.ts` e preencha. Eventos são ordenados pela data mais
próxima e somem da agenda depois que terminam. Sem eventos cadastrados, a seção mostra apenas os
cultos regulares.

### Publicar um testemunho

Em `src/data/testimonials.ts`, adicione o item com `authorized: true`. Só publique com
autorização expressa da pessoa. Sem itens autorizados, a seção inteira fica oculta.

---

## Fotos e vídeos

Coloque os arquivos em `public/media/`. Consulte `public/media/README.md` para a lista completa
de arquivos esperados e formatos.

Enquanto uma foto não existir, o site mostra um **placeholder identificado** — uma composição em
gradiente com o rótulo "Foto real em breve" e o caminho do arquivo esperado. Nenhuma imagem de
banco de imagens é usada.

**Regras editoriais (importantes):**

- Use apenas fotos reais da igreja, com autorização de uso de imagem.
- Não altere rostos, não gere rostos artificiais, não crie multidões falsas.
- Ajustes permitidos: iluminação, contraste, enquadramento, compressão.
- Preserve o contexto original das fotos.
- Sempre escreva o texto alternativo (`alt`) descrevendo o que aparece na foto.

**Vídeo do hero.** Ordem de preferência: stream HLS (`VITE_HERO_HLS_URL`) → `public/media/hero-culto.mp4`
→ imagem de fallback → placeholder. O vídeo é sempre mudo, em loop e `playsInline`.
Em conexões lentas (`saveData`, 2G/3G) ou com `prefers-reduced-motion`, o site pula o vídeo e usa
a imagem.

---

## Formulários, backend e painel administrativo

Os dois formulários (visita e oração) gravam direto no banco de dados via
[Supabase](https://supabase.com) (`src/lib/api.ts` → `src/lib/supabase.ts`):

| Formulário | Tabela | Campos |
|---|---|---|
| Planejar visita | `visit_requests` | `name, whatsapp?, visit_date?, people_count, bringing_children, notes?, consent` |
| Pedido de oração | `prayer_requests` | `name?, whatsapp?, request, confidential, consent` |

Sem `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` definidas, o envio é **simulado** em
desenvolvimento e desativado em produção (o site orienta a pessoa a usar o WhatsApp).

O front já cuida de: validação de campos, máscara de telefone, estados de envio/sucesso/erro,
bloqueio de envio duplicado e um campo *honeypot* contra robôs.

Os pedidos ficam visíveis para a equipe em um **painel administrativo** protegido por login, em
`/admin` — lá dá para ver, filtrar por status (Novo / Em andamento / Concluído), atribuir um
responsável e deixar observações internas. Row Level Security no Postgres garante que o site só
consegue *inserir* pedidos; só um usuário logado e cadastrado como admin consegue *ler* ou
*atualizar*. Há também uma notificação por e-mail opcional a cada novo envio.

**Passo a passo completo de configuração (criar o projeto Supabase, rodar o schema, cadastrar o
primeiro administrador e ativar o e-mail de notificação): [`docs/PAINEL-ADMINISTRATIVO.md`](docs/PAINEL-ADMINISTRATIVO.md).**

Pedidos de oração são **dados sensíveis** — nunca são publicados no site, nunca são salvos no
navegador e o conteúdo nunca é enviado a ferramentas de análise (`src/lib/analytics.ts`).

---

## Variáveis de ambiente

Veja `.env.example` para a lista comentada. Resumo:

| Variável | Para que serve |
|---|---|
| `VITE_SITE_URL` | URL final do site (SEO, compartilhamento, Schema.org) |
| `VITE_WHATSAPP_NUMBER` | Número com país e DDD, só dígitos (ex.: `5514999999999`) |
| `VITE_PHONE`, `VITE_EMAIL` | Contatos opcionais |
| `VITE_INSTAGRAM_URL`, `VITE_FACEBOOK_URL`, `VITE_YOUTUBE_URL` | Redes sociais |
| `VITE_LIVE_STREAM_URL` | Link da transmissão ao vivo |
| `VITE_HERO_HLS_URL` | Stream HLS do vídeo do hero |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Backend dos formulários e do painel `/admin` (veja `docs/PAINEL-ADMINISTRATIVO.md`) |
| `VITE_MAPS_EMBED_URL` | URL alternativa de incorporação do mapa |
| `VITE_ANALYTICS_DOMAIN`, `VITE_ANALYTICS_SRC` | Analytics opcional |

Campos em branco **não aparecem no site**. O botão de WhatsApp, por exemplo, só é renderizado
quando `VITE_WHATSAPP_NUMBER` está preenchido — nunca publicamos um link fictício.

---

## Estrutura de pastas

```
src/
├── components/
│   ├── forms/       VisitPlannerForm, PrayerRequestForm, Field, Checkbox, FormStatus
│   ├── layout/      Navbar, MobileMenu, LoadingScreen, FooterVideo, WhatsAppButton,
│   │                MobileActionBar, CookieConsent, PrivacyModal
│   ├── sections/    Hero, WelcomeStatement, Jesus, FirstVisit, Services, NextServiceCard,
│   │                AboutChurch, Beliefs, Mission, Gallery, Testimonies, Events,
│   │                Ministries, VisitPlanner, Prayer, Location
│   ├── ui/          GradientButton, SectionHeader, AnimatedBorder, VideoBackground,
│   │                Marquee, Modal, Lightbox, MediaPlaceholder, Logo, Reveal
│   └── SeoJsonLd.tsx
├── data/            church, services, events, ministries, testimonials, beliefs, faq,
│                    gallery, navigation, privacy
├── hooks/           useNextService, usePrefersReducedMotion, useFocusTrap, useScrollLock,
│                    useSessionFlag, useNoIndex
├── lib/             schedule, calendar, share, api, supabase, adminAuth, adminData,
│                    analytics, env, utils, site-ui
├── pages/           HomePage, PrivacyPage, NotFoundPage
│   └── admin/       AdminLoginPage, AdminDashboardPage, RequireAdminAuth (rota /admin)
├── types/           interfaces de Service, Event, Ministry, Testimonial, Belief, Gallery…
├── App.tsx
├── main.tsx
└── index.css

supabase/
├── schema.sql                          Tabelas, RLS e gatilhos (rodar no SQL Editor)
└── functions/notify-new-submission/    Edge Function opcional de e-mail (ver docs/PAINEL-ADMINISTRATIVO.md)
```

---

## Acessibilidade

- HTML semântico, hierarquia de headings correta, link "Pular para o conteúdo".
- Navegação completa por teclado e foco sempre visível.
- Modais com *focus trap*, fechamento por `Esc` e retorno do foco ao elemento anterior.
- Todo ícone decorativo tem `aria-hidden`; ícones funcionais têm `aria-label`.
- Labels associados aos campos e mensagens de erro com `role="alert"`.
- Alvos de toque com no mínimo 44px.
- A informação nunca depende só da cor (as crenças, por exemplo, têm ícone + texto).
- `prefers-reduced-motion` desliga o loading, o marquee, o parallax e as animações contínuas.

---

## Performance

- Seções abaixo da dobra entram por `React.lazy` + `Suspense`.
- `hls.js` só é baixado se houver um stream HLS configurado.
- Mapa carrega sob demanda, depois de um clique.
- Vídeo com `poster`, `preload="metadata"` e fallback para imagem em conexões lentas.
- Chunks separados para React, Framer Motion, GSAP e hls.js.
- Fontes com `display=swap` e `preconnect`.
- Nenhum `console.log` em produção (regra do ESLint).

Para as metas de Lighthouse, exporte as imagens em WebP/AVIF, comprima o vídeo do hero
(sugerido: até 6 MB, 1080p) e sirva tudo com cache longo.

---

## SEO e dados estruturados

Metadados, canonical, Open Graph, Twitter Card, favicon, manifest, `robots.txt` e `sitemap.xml`
já estão configurados. Atualize as URLs em `index.html`, `public/robots.txt` e
`public/sitemap.xml` quando o domínio definitivo for definido.

`src/components/SeoJsonLd.tsx` gera o JSON-LD com `Church`, `PlaceOfWorship`, `Organization`,
`PostalAddress`, `OpeningHoursSpecification`, `WebSite` e um `Event` para cada evento cadastrado.
Os horários vêm de `src/data/services.ts` — não é preciso duplicar nada.

---

## Privacidade e LGPD

- Política completa em `src/data/privacy.ts`, disponível em modal e na rota `/privacidade`.
- Banner de cookies simples, com "Aceitar" e "Recusar" de mesmo peso visual.
- Analytics só dispara após consentimento (`src/lib/analytics.ts`).
- Eventos de analytics nunca recebem nome, telefone, e-mail nem o conteúdo de pedidos de oração.
- Pedidos de oração não são armazenados no navegador.

---

## Publicação

O build gera arquivos estáticos em `dist/`. Funciona em Vercel, Netlify, Cloudflare Pages ou
qualquer servidor de estáticos.

```bash
npm run build
```

> A pasta **`2q-avare-dist/`** (ao lado deste projeto) já contém um build de produção pronto.
> É só subir o conteúdo dela para a hospedagem, lembrando de configurar o *fallback* de SPA.

**Configurações necessárias em qualquer host:**

1. Defina as variáveis `VITE_*` no painel do provedor antes do build.
2. Configure o *fallback* de SPA: toda rota deve servir `index.html`
   (a rota `/privacidade` depende disso).
3. Sirva sob HTTPS.

<details>
<summary>Netlify — <code>_redirects</code></summary>

```
/*  /index.html  200
```
</details>

<details>
<summary>Vercel — <code>vercel.json</code></summary>

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```
</details>

### Checklist antes de publicar

- [ ] `VITE_WHATSAPP_NUMBER` preenchido
- [ ] Redes sociais conferidas no `.env`
- [ ] `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` configuradas (veja `docs/PAINEL-ADMINISTRATIVO.md`)
- [ ] Primeiro usuário administrador cadastrado em `admin_users`
- [ ] Fotos e vídeos reais em `public/media/`
- [ ] `og-image.jpg` (1200x630) criada
- [ ] Domínio atualizado em `index.html`, `robots.txt` e `sitemap.xml`
- [ ] `npm run lint && npm run build` sem erros
- [ ] Formulários testados de ponta a ponta
- [ ] Teste com teclado e com leitor de tela
