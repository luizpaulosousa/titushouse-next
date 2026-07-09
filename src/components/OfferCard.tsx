"use client"

import { SafeImage } from "@/components/SafeImage"
import { amazonURL, amazonImageURL } from "@/lib/api"
import type { Produto } from "@/types"

function isValidImageURL(url: string | null): boolean {
  if (!url) return false
  return url.startsWith("http://") || url.startsWith("https://")
}

interface OfferCardProps {
  produto: Produto
}

function calcDiscount(produto: Produto): number | null {
  if (!produto.preco || !produto.preco_original) return null
  return Math.round((1 - produto.preco / produto.preco_original) * 100)
}

export function OfferCard({ produto }: OfferCardProps) {
  const discount = calcDiscount(produto)
  const href = produto.asin
    ? amazonURL(produto.asin)
    : `https://www.amazon.com.br/s?k=${encodeURIComponent(produto.nome)}&tag=titusindica-20`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener sponsored"
      className="group flex flex-col rounded-lg border border-border bg-bg-card p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-bg-card-hover hover:shadow-md"
    >
      <div className="relative mb-2 aspect-square overflow-hidden rounded bg-bg-secondary">
        <SafeImage
          src={isValidImageURL(produto.imagem_url) ? produto.imagem_url! : undefined}
          fallbackSrc={produto.asin ? amazonImageURL(produto.asin) : undefined}
          alt={produto.nome}
          className="absolute inset-0 h-full w-full object-contain p-1 transition-transform group-hover:scale-105"
          loading="lazy"
        />
        {discount && discount > 0 && (
          <span className="absolute left-1 top-1 rounded bg-cta px-1.5 py-0.5 text-[10px] font-bold text-cta-text">
            -{discount}%
          </span>
        )}
      </div>

      <h3 className="mb-1 line-clamp-2 text-[13px] font-semibold leading-snug text-text-primary group-hover:text-primary">
        {produto.nome}
      </h3>

      <div className="mt-auto flex items-baseline gap-1.5">
        {produto.preco ? (
          <span className="text-base font-bold text-text-primary">
            R$ {produto.preco.toLocaleString("pt-BR")}
          </span>
        ) : (
          <span className="text-sm font-bold text-text-tertiary">
            Preço indisponível
          </span>
        )}
        {produto.preco_original && produto.preco && (
          <span className="text-[11px] text-price-original line-through">
            R$ {produto.preco_original.toLocaleString("pt-BR")}
          </span>
        )}
      </div>
    </a>
  )
}
