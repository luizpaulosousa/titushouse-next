import type { Produto, ProdutoDetalhe } from "@/types"

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ?? "https://titushouse.onrender.com"

export async function fetchJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(API_BASE + path, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  })
  if (!res.ok) throw new Error(`API ${res.status}: ${res.statusText}`)
  return res.json()
}

export async function fetchProdutosGrupos(): Promise<Record<string, Produto[]>> {
  return fetchJSON("/api/produtos/grupos")
}

export async function fetchProduto(slug: string): Promise<ProdutoDetalhe> {
  const data: Produto = await fetchJSON(`/api/produtos/${slug}`)
  let bullets: string[] = []
  if (data.descricao) {
    try {
      const parsed = JSON.parse(data.descricao)
      if (Array.isArray(parsed)) bullets = parsed
    } catch {
      bullets = data.descricao.split("\n").filter(Boolean)
    }
  }
  return { ...data, bullets }
}

export async function fetchProdutosPorCategoria(
  categoria: string
): Promise<Produto[]> {
  const res = await fetchJSON<{ data: Produto[] }>(
    `/api/produtos?categoria=${encodeURIComponent(categoria)}`
  )
  return res.data
}

export async function fetchCategorias(): Promise<string[]> {
  return fetchJSON("/api/categorias")
}

export async function fetchTodosProdutos(): Promise<Produto[]> {
  const categorias = await fetchCategorias()
  const resultados: Produto[] = []
  for (const cat of categorias) {
    const produtos = await fetchProdutosPorCategoria(cat)
    resultados.push(...produtos)
  }
  return resultados
}

const TAG = "titusindica-20"

export function amazonURL(asin: string): string {
  return `https://www.amazon.com.br/dp/${asin}?tag=${TAG}`
}

export function amazonImageURL(asin: string): string {
  return `https://ws-na.amazon-adsystem.com/widgets/q?_encoding=UTF8&ASIN=${asin}&Format=_SL500_&ID=AsinImage&MarketPlace=BR&ServiceVersion=20070822&WS=1&tag=${TAG}`
}

export function affiliateUrl(slug: string): string {
  return `${API_BASE}/go/${slug}`
}
