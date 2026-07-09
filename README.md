# TitusHouse — Frontend

Hub de ofertas Amazon com link de afiliado transparente.

## Stack

- **Next.js 16.2** (Turbopack)
- **React 19.2**
- **Tailwind CSS 4**
- **TypeScript**

## URLs

| Ambiente | URL |
|----------|-----|
| Produção | [titushouse-next.vercel.app](https://titushouse-next.vercel.app) |
| API | [titushouse.onrender.com](https://titushouse.onrender.com) |
| Repo | [github.com/TitusIndica/titushouse-next](https://github.com/TitusIndica/titushouse-next) |

## Estrutura

```
src/
├── app/
│   ├── layout.tsx          ← Layout raiz + metadata SEO
│   ├── page.tsx            ← Home (hero + grid de ofertas)
│   ├── not-found.tsx       ← 404 customizado
│   ├── robots.ts           ← robots.txt dinâmico
│   ├── sitemap.ts          ← Sitemap dinâmico
│   ├── sobre/page.tsx      ← Página Sobre + disclaimer
│   ├── cat/[categoria]/    ← Página de categoria
│   └── produto/[slug]/     ← Página de detalhe do produto
├── components/
│   ├── SafeImage.tsx        ← Imagem com fallback (3 tentativas)
│   ├── OfferCard.tsx        ← Card de oferta (imagem, nome, preço, desconto)
│   ├── Header.tsx           ← Header com busca e navegação
│   ├── Footer.tsx           ← Footer com disclaimer de afiliado
│   ├── Badge.tsx            ← Badge (categoria, desconto, cupom)
│   ├── Breadcrumb.tsx       ← Breadcrumb navigation
│   ├── CTAPrimary.tsx       ← Botão CTA "Ver na Amazon →"
│   ├── SearchBar.tsx        ← Busca de produtos
│   ├── SkeletonCard.tsx     ← Skeleton loading
│   └── ProductRating.tsx    ← Rating visual
├── lib/
│   └── api.ts              ← Fetch helpers + URL builders
└── types.ts                 ← Tipos TypeScript (Produto, ProdutoDetalhe)
```

## Comandos

```bash
npm run dev        # Dev server (Turbopack)
npm run build      # Build de produção
npm run typecheck  # TypeScript check
npm run lint       # ESLint
```

## Categorias

| Slug | Label |
|------|-------|
| `smartphone` | Smartphone |
| `fone-audio` | Fone / Áudio |
| `notebook` | Notebook |
| `monitor` | Monitor |
| `tablet` | Tablet |
| `smartwatch` | Smartwatch |
| `hardware` | Hardware |
| `tv` | TV |
| `casa-inteligente` | Casa Inteligente |
| `acessorios` | Acessórios |
| `console` | Console |

## SafeImage — Fallback em cascata

Componente de imagem com 3 níveis de fallback:

| Nível | Fonte | Gatilho |
|-------|-------|---------|
| 1 | `imagem_url` do banco (CDN Amazon) | — |
| 2 | Amazon Affiliate Widget (gerado via ASIN) | HTTP 404/erro ou `naturalWidth === 0` |
| 3 | Placeholder SVG "Sem imagem" | Ambos falharam |

## Deploy

Vercel com deploy automático no push para `main`.
Build: `next build` (Turbopack). 7 rotas: `/`, `/sobre`, `/cat/[categoria]`, `/produto/[slug]`, `/robots.txt`, `/sitemap.xml`, `/_not-found`.
