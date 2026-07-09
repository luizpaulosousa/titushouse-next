"use client"

import { Search, X } from "lucide-react"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"
import { fetchTodosProdutos } from "@/lib/api"
import type { Produto } from "@/types"

export function SearchBar() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [results, setResults] = useState<Produto[]>([])
  const [loading, setLoading] = useState(false)
  const ref = useRef<HTMLDivElement>(null!)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  useEffect(() => {
    if (produtos.length > 0) return
    let cancelled = false
    setLoading(true)
    fetchTodosProdutos()
      .then((p) => {
        if (!cancelled) setProdutos(p)
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [produtos.length])

  const search = useCallback(
    (q: string) => {
      setQuery(q)
      if (!q.trim()) {
        setResults([])
        return
      }
      const lower = q.toLowerCase()
      const matches = produtos
        .filter((p) =>
          p.nome.toLowerCase().includes(lower)
        )
        .slice(0, 8)
      setResults(matches)
    },
    [produtos]
  )

  return (
    <div ref={ref} className="relative flex-1 max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={16} />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            search(e.target.value)
            setOpen(true)
          }}
          onFocus={() => {
            if (query.trim()) setOpen(true)
          }}
          placeholder="Buscar ofertas..."
          className="w-full rounded-lg border border-border bg-bg-secondary py-2 pl-10 pr-8 text-sm text-text-primary placeholder:text-text-tertiary outline-none transition-colors focus:border-primary focus:bg-bg-card"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("")
              setResults([])
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-text-tertiary hover:text-text-primary"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {open && results.length > 0 && (
        <div className="absolute left-0 top-full mt-1 w-full rounded-lg border border-border bg-white shadow-lg z-50 overflow-hidden">
          {results.map((p) => (
            <Link
              key={p.slug}
              href={`/cat/${p.categoria || "outros"}`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
            >
              <img
                src={p.imagem_url || ""}
                alt=""
                className="h-8 w-8 rounded object-contain bg-bg-secondary"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none"
                }}
              />
              <span className="line-clamp-1">{p.nome}</span>
              {p.preco && (
                <span className="ml-auto shrink-0 text-xs font-semibold text-primary">
                  R$ {p.preco.toLocaleString("pt-BR")}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}

      {open && query && !loading && results.length === 0 && (
        <div className="absolute left-0 top-full mt-1 w-full rounded-lg border border-border bg-white shadow-lg z-50 p-4 text-center text-sm text-text-tertiary">
          Nenhuma oferta encontrada para &quot;{query}&quot;
        </div>
      )}
    </div>
  )
}
