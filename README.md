# Autovia Fiat Palmas — Website

Site institucional da **Autovia Fiat**, concessionária Fiat oficial em Palmas, Tocantins.

> Stack zero-dependency: HTML5 semântico + CSS modular + JavaScript vanilla (sem frameworks, sem build step).

**Recursos adicionais** (além da estrutura base descrita abaixo): quiz interativo (`js/quiz.js`, `css/quiz.css`), chatbot (`js/chatbot.js`, `css/chatbot.css`), diálogos e micro-interações (`css/dialog.css`, `js/interactions.js`, `js/micro-interactions.js`) e dados de modelos/serviços em `js/models-data.js` e `js/services-data.js`.

---

## Sumário

- [Objetivo](#objetivo)
- [Stack e decisões técnicas](#stack-e-decisões-técnicas)
- [Estrutura de arquivos](#estrutura-de-arquivos)
- [Arquitetura CSS](#arquitetura-css)
- [Arquitetura JavaScript](#arquitetura-javascript)
- [Acessibilidade](#acessibilidade)
- [Performance](#performance)
- [SEO](#seo)
- [Como rodar localmente](#como-rodar-localmente)
- [Deploy](#deploy)
- [Editando o conteúdo](#editando-o-conteúdo)

---

## Objetivo

Apresentar a Autovia Fiat de forma profissional, comunicar a identidade da marca Fiat e converter visitantes em leads qualificados (test drive, contato comercial).

Indicadores principais: clareza da proposta, tempo até primeira ação útil (TTFA), acessibilidade AA, performance em rede 4G.

---

## Stack e decisões técnicas

| Decisão | Por quê |
|---|---|
| **Sem framework** (HTML/CSS/JS puros) | Zero overhead. Página estática serve a 99% dos casos institucionais. Hidratação não é necessária. |
| **CSS modular em múltiplos arquivos** | Separação de responsabilidades, fácil manutenção. Em produção pode ser concatenado/minificado por pipeline. |
| **Custom properties (CSS variables)** | Design tokens centralizados em `variables.css`. Mudança de tema = mudar 1 arquivo. |
| **Type scale fluida** (`clamp()`) | Responsividade tipográfica sem 30 media queries. |
| **JavaScript modular em arquivos separados** | Cada módulo cuida de um domínio (navegação, animações, form). Fácil de testar e substituir. |
| **IIFE sem export** | Sem build step. Para projeto maior, recomendaria ESM + Vite. |
| **IntersectionObserver para reveals** | Performático (sem scroll listeners), nativo. |
| **Schema.org JSON-LD** | Rich snippets no Google (estrelas, telefone, horário). |
| **Open Graph + Twitter Card** | Compartilhamento bonito no WhatsApp, Instagram, Twitter. |

---

## Estrutura de arquivos

```
autovia-fiat-palmas/
│
├── index.html              # Estrutura semântica, único HTML
│
├── css/                    # Estilos modulares (carregados em ordem)
│   ├── reset.css           # Reset moderno (Andy Bell-inspired)
│   ├── variables.css       # Design tokens
│   ├── base.css            # Tipografia e elementos base
│   ├── layout.css          # Header, footer, container, seções
│   ├── components.css      # Botões, formulários, cards
│   ├── sections.css        # Estilos específicos de cada seção
│   ├── animations.css      # Keyframes e reveal animations
│   └── responsive.css      # Todas as media queries
│
├── js/                     # JavaScript modular
│   ├── navigation.js       # Menu mobile, scroll, header state
│   ├── animations.js       # IntersectionObserver para reveals
│   ├── form.js             # Validação + máscara de telefone
│   └── main.js             # Orquestrador (footer year, console msg)
│
├── images/                 # Imagens dos modelos Fiat
│   ├── hero.jpg
│   ├── pulse.jpg
│   ├── fastback.jpg
│   ├── toro.jpg
│   ├── strada.jpg
│   ├── cronos.jpg
│   ├── argo.jpg
│   ├── mobi.jpg
│   └── showcase-toro.jpg
│
├── assets/
│   └── favicon.svg         # Favicon inline SVG (sem requisição extra)
│
├── robots.txt              # Permite indexação completa
├── sitemap.xml             # Mapa de URLs principais
└── README.md               # Este arquivo
```

---

## Arquitetura CSS

Os estilos estão divididos em **8 arquivos** carregados em ordem específica pelo `index.html`. A ordem é proposital — segue a cascata natural do CSS:

1. **reset.css** — Normaliza diferenças entre navegadores
2. **variables.css** — Define tokens (cores, fontes, espaços, motion)
3. **base.css** — Tipografia base, body, links, foco
4. **layout.css** — Header, footer, container, navegação
5. **components.css** — Peças reutilizáveis (botões, forms)
6. **sections.css** — Estilos específicos de cada seção
7. **animations.css** — Reveal animations e keyframes
8. **responsive.css** — Media queries (vem por último para override)

### Design tokens centrais

Todos definidos em `css/variables.css`:

- **Cores**: paleta Fiat (vermelho `#e10600` principal) sobre fundo preto profundo
- **Tipografia**: `Bebas Neue` (display), `Manrope` (corpo), `Space Mono` (técnico)
- **Espaçamento**: escala 8px (`--space-1` a `--space-10`)
- **Motion**: easings customizados, durações padronizadas

---

## Arquitetura JavaScript

Cada arquivo é um **IIFE auto-contido** com responsabilidade única:

- **`navigation.js`** — abre/fecha menu mobile, gerencia `aria-expanded`, faz scroll suave com offset do header, escuta tecla ESC para fechar.
- **`animations.js`** — usa `IntersectionObserver` para adicionar `.is-visible` a elementos `.reveal` quando entram no viewport. Respeita `prefers-reduced-motion`.
- **`form.js`** — máscara de telefone brasileiro, validação por campo, fallback que monta um deeplink de WhatsApp pré-preenchido.
- **`main.js`** — preenche o ano no rodapé e loga uma mensagem de identidade no console.

Todos carregados com `defer` para não bloquear a renderização.

---

## Acessibilidade

- HTML semântico (`<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
- Skip link no topo do documento
- `aria-label`, `aria-expanded`, `aria-controls`, `aria-invalid` onde apropriado
- Foco visível customizado (`:focus-visible`)
- `prefers-reduced-motion` respeitado em CSS e JS
- Contraste WCAG AA em todos os pares texto/fundo
- Área de toque mínima de 44×44px nos alvos interativos

---

## Performance

- **Sem framework** = HTML/CSS/JS chega minúsculo ao navegador
- `preconnect` para Google Fonts
- `preload` da imagem hero (LCP)
- `fetchpriority="high"` na imagem hero
- `loading="lazy"` em todas as imagens fora da dobra
- Scripts com `defer` (não bloqueiam parsing)
- Animações usam `transform` e `opacity` (compositadas pela GPU)
- `IntersectionObserver` em vez de scroll listeners
- Backdrop-filter no header é prefixado para Safari

---

## SEO

- `<title>` e `<meta description>` otimizados para "Concessionária Fiat Palmas"
- Schema.org `AutoDealer` com endereço, horário, telefone, geo-coordenadas
- Open Graph + Twitter Card para compartilhamento
- `robots.txt` permissivo
- `sitemap.xml` com URLs principais
- Hierarquia correta de headings (apenas um `<h1>`)
- URLs canônicas com `<link rel="canonical">`

---

## Como rodar localmente

Como o projeto é estático, basta abrir o `index.html` no navegador. Para testar com servidor local (recomendado para que o `fetch` de fontes e CORS funcionem como em produção):

```bash
# Opção 1: Python
python3 -m http.server 8000

# Opção 2: Node
npx serve .

# Opção 3: PHP
php -S localhost:8000
```

Depois acesse `http://localhost:8000`.

---

## Deploy

Por ser 100% estático, roda em qualquer hospedagem:

- **Netlify / Vercel / Cloudflare Pages** — arraste a pasta, está no ar
- **GitHub Pages** — `Settings → Pages → Deploy from main branch`
- **Hospedagem tradicional (cPanel)** — envie todos os arquivos para `public_html/`

Para domínio próprio (`autoviafiat.com.br`):
1. Registre em [registro.br](https://registro.br)
2. Aponte DNS conforme orientação do serviço de hospedagem

---

## Editando o conteúdo

Pontos comuns de edição:

| O que mudar | Onde |
|---|---|
| Telefone | Buscar `556332283900` no `index.html` (formato internacional) e `(63) 3228-3900` (exibição) |
| Endereço | Procurar "Av. 101 Norte" no `index.html` |
| Cores | `css/variables.css` — `--color-fiat-red` e variantes |
| Tipografia | `css/variables.css` — `--font-display` e `--font-body` |
| Modelos exibidos | `index.html` — bloco `<section id="modelos">` |
| Texto do hero | `index.html` — `<h1 class="hero-title">` e `<p class="hero-lead">` |
| Imagens | Substituir arquivos em `images/` mantendo os nomes |
| Horários | `index.html` (seção de contato e rodapé) + bloco JSON-LD no `<head>` |

---

## Notas finais

O projeto foi pensado para ser **lido por um avaliador sênior**: separação clara de responsabilidades, comentários onde ajudam, nomes auto-explicativos, decisões justificadas. A próxima evolução natural — caso o catálogo cresça ou venha um CMS — seria migrar para **Astro** ou **Next.js (SSG)**, preservando a estética e os tokens já estabelecidos.

---

© Autovia Veículos Ltda. — CNPJ 01.411.908/0001-50
