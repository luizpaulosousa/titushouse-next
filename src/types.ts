export interface Produto {
  slug: string
  nome: string
  asin: string | null
  descricao: string | null
  imagem_url: string | null
  categoria: string | null
  preco: number | null
  preco_original: number | null
  loja_prioritaria: string
  cupom: string | null
  created_at?: string
}

export interface ProdutoDetalhe extends Produto {
  bullets: string[]
}

export interface ProdutoGrupo {
  [categoria: string]: Produto[]
}
