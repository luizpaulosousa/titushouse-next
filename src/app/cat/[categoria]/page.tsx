import type { Metadata } from "next"
import { OfferCard } from "@/components/OfferCard"
import { Breadcrumb } from "@/components/Breadcrumb"
import { fetchProdutosPorCategoria } from "@/lib/api"
import type { Produto } from "@/types"

const CAT_MAP: Record<string, string> = {
  smartphone: "Smartphone",
  "fone-audio": "Fone / Áudio",
  notebook: "Notebook",
  monitor: "Monitor",
  tablet: "Tablet",
  smartwatch: "Smartwatch",
  hardware: "Hardware",
  tv: "TV",
  "casa-inteligente": "Casa Inteligente",
  acessorios: "Acessórios",
  console: "Console",
}

function catLabel(slug: string): string {
  return CAT_MAP[slug] ?? slug
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>
}): Promise<Metadata> {
  const { categoria } = await params
  const label = catLabel(categoria)
  return {
    title: `${label} com Menor Preço na Amazon`,
    description: `Ofertas de ${label.toLowerCase()} com desconto real na Amazon. Preços atualizados e link de afiliado transparente.`,
    alternates: {
      canonical: `https://titushouse.vercel.app/cat/${categoria}`,
    },
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoria: string }>
}) {
  const { categoria } = await params
  const label = catLabel(categoria)
  let produtos: Produto[] = []
  try {
    produtos = await fetchProdutosPorCategoria(label)
  } catch {
    // API offline
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 lg:px-12">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label, href: `/cat/${categoria}` },
        ]}
      />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-text-primary">{label}</h1>
        <p className="text-sm text-text-secondary">
          {produtos.length} {produtos.length === 1 ? "oferta" : "ofertas"}
        </p>
      </div>

      {produtos.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <h2 className="text-xl font-semibold text-text-primary">
            Nenhuma oferta em {label}
          </h2>
          <p className="max-w-sm text-text-secondary">
            Ainda não temos ofertas nesta categoria. As ofertas são
            atualizadas toda semana — volte em breve.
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
