import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { SafeImage } from "@/components/SafeImage"
import { Badge } from "@/components/Badge"
import { Breadcrumb } from "@/components/Breadcrumb"
import { CTAPrimary } from "@/components/CTAPrimary"
import { OfferCard } from "@/components/OfferCard"
import { fetchProduto, fetchProdutosPorCategoria, affiliateUrl, amazonImageURL } from "@/lib/api"
import type { Produto } from "@/types"

async function getRelacionados(
  categoria: string | null,
  slug: string
): Promise<Produto[]> {
  if (!categoria) return []
  try {
    const data = await fetchProdutosPorCategoria(categoria)
    return data.filter((p) => p.slug !== slug).slice(0, 4)
  } catch {
    return []
  }
}

function calcDiscount(
  preco: number | null,
  original: number | null
): number | null {
  if (!preco || !original) return null
  return Math.round((1 - preco / original) * 100)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  try {
    const produto = await fetchProduto(slug)
    const description = produto.preco
      ? `${produto.nome} por R$ ${produto.preco.toLocaleString("pt-BR")} na Amazon. Link de afiliado transparente.`
      : `${produto.nome} com menor preço na Amazon. Confira oferta verificada.`
    return {
      title: `${produto.nome} — Menor Preço na Amazon`,
      description,
      openGraph: {
        title: `${produto.nome} — Menor Preço na Amazon | TitusHouse`,
        description,
        images: produto.imagem_url ? [produto.imagem_url] : [],
      },
      alternates: {
        canonical: `https://titushouse.vercel.app/produto/${slug}`,
      },
    }
  } catch {
    return { title: "Produto não encontrado" }
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let produto
  try {
    produto = await fetchProduto(slug)
  } catch {
    notFound()
  }

  const discount = calcDiscount(produto.preco, produto.preco_original)
  const relacionados = await getRelacionados(produto.categoria, slug)

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 lg:px-12">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          ...(produto.categoria
            ? [
                {
                  label: produto.categoria,
                  href: `/cat/${produto.categoria.toLowerCase()}`,
                },
              ]
            : []),
          { label: produto.nome, href: `/produto/${slug}` },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="relative aspect-video overflow-hidden rounded-lg bg-bg-secondary lg:col-span-3">
            <SafeImage
              src={produto.imagem_url ?? ""}
              fallbackSrc={produto.asin ? amazonImageURL(produto.asin) : undefined}
              alt={produto.nome}
              className="absolute inset-0 h-full w-full object-contain"
            />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-2">
          <div className="flex items-center gap-2">
            {produto.categoria && (
              <Badge variant="primary">{produto.categoria}</Badge>
            )}
          </div>

          <h1 className="text-2xl font-bold text-text-primary">
            {produto.nome}
          </h1>

          {produto.preco ? (
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-text-primary">
                R$ {produto.preco.toLocaleString("pt-BR")}
              </span>
              {produto.preco_original && (
                <span className="text-lg text-price-original line-through">
                  R$ {produto.preco_original.toLocaleString("pt-BR")}
                </span>
              )}
              {discount && discount > 0 && (
                <Badge variant="success">-{discount}%</Badge>
              )}
            </div>
          ) : (
            <span className="text-xl text-text-tertiary">
              Preço indisponível
            </span>
          )}

          <div className="flex flex-wrap gap-2">
            {produto.cupom && (
              <Badge variant="warning">Cupom: {produto.cupom}</Badge>
            )}
          </div>

          <CTAPrimary href={affiliateUrl(slug)} fullWidth className="mt-2">
            Ver oferta na Amazon →
          </CTAPrimary>

          <p className="text-xs text-text-tertiary">
            Ao clicar, você será redirecionado à Amazon. Podemos receber
            comissão pela venda. Você não paga nada a mais por isso.
          </p>
        </div>
      </div>

      {produto.bullets.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-semibold text-text-primary">
            Especificações
          </h2>
          <ul className="space-y-2">
            {produto.bullets.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-text-secondary"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      )}

      {relacionados.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-4 text-xl font-semibold text-text-primary">
            Quem viu esta oferta também viu
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relacionados.map((p) => (
              <OfferCard key={p.slug} produto={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
