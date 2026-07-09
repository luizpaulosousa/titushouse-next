import { OfferCard } from "@/components/OfferCard"
import { SafeImage } from "@/components/SafeImage"
import { Badge } from "@/components/Badge"
import { fetchProdutosGrupos, amazonURL, amazonImageURL } from "@/lib/api"
import type { Produto } from "@/types"

function flatten(grupos: Record<string, Produto[]>): Produto[] {
  return Object.values(grupos).flat()
}

function findHero(produtos: Produto[]): Produto | null {
  const comDesconto = produtos.filter(
    (p) => p.preco && p.preco_original && p.preco < p.preco_original
  )
  if (comDesconto.length === 0) return produtos[0] ?? null
  return comDesconto.sort(
    (a, b) =>
      (1 - a.preco! / a.preco_original!) - (1 - b.preco! / b.preco_original!)
  )[comDesconto.length - 1]
}

export default async function HomePage() {
  let produtos: Produto[] = []
  try {
    const grupos = await fetchProdutosGrupos()
    produtos = flatten(grupos)
  } catch {
    // API offline — mostra empty state
  }

  const hero = findHero(produtos)
  const discount =
    hero?.preco && hero.preco_original
      ? Math.round((1 - hero.preco / hero.preco_original) * 100)
      : null
  const heroHref = hero?.asin
    ? amazonURL(hero.asin)
    : `https://www.amazon.com.br/s?k=${encodeURIComponent(hero?.nome ?? "")}&tag=titusindica-20`

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 lg:px-12">
      {hero && (
        <div className="mb-10 overflow-hidden rounded-xl border-2 border-primary bg-bg-card shadow-lg">
          <div className="flex flex-col md:flex-row">
            <div className="relative aspect-square w-full md:w-1/2">
                <SafeImage
                  src={hero.imagem_url ?? ""}
                  fallbackSrc={hero.asin ? amazonImageURL(hero.asin) : undefined}
                  alt={hero.nome}
                  className="absolute inset-0 h-full w-full object-contain p-4"
                />
            </div>
            <div className="flex flex-col justify-center gap-3 p-6 md:w-1/2">
              <Badge variant="primary">Oferta do Dia</Badge>
              <h2 className="text-2xl font-bold text-text-primary">
                {hero.nome}
              </h2>
              <div className="flex items-baseline gap-3">
                {hero.preco && (
                  <span className="text-3xl font-bold text-text-primary">
                    R$ {hero.preco.toLocaleString("pt-BR")}
                  </span>
                )}
                {hero.preco_original && (
                  <span className="text-lg text-price-original line-through">
                    R$ {hero.preco_original.toLocaleString("pt-BR")}
                  </span>
                )}
                {discount && discount > 0 && (
                  <Badge variant="success">-{discount}%</Badge>
                )}
              </div>
              <a
                href={heroHref}
                target="_blank"
                rel="noopener sponsored"
                className="inline-flex w-fit items-center gap-2 rounded-xl bg-cta px-6 py-3 text-base font-semibold text-cta-text shadow-sm transition-all hover:bg-cta-hover"
              >
                Ver na Amazon →
              </a>
            </div>
          </div>
        </div>
      )}

      {produtos.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <h2 className="text-xl font-semibold text-text-primary">
            Ainda não temos ofertas
          </h2>
          <p className="max-w-sm text-text-secondary">
            Estamos selecionando os melhores descontos da Amazon. Volte em
            breve — atualizamos as ofertas toda semana.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {produtos.map((produto) => (
            <OfferCard key={produto.slug} produto={produto} />
          ))}
        </div>
      )}
    </div>
  )
}
