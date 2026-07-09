"use client"

import Link from "next/link"
import { ChevronDown, Grid3X3, Menu, X } from "lucide-react"
import { useState } from "react"
import { SearchBar } from "@/components/SearchBar"

interface CatItem {
  label: string
  slug: string
}

interface CatGroup {
  title: string
  items: CatItem[]
}

const CATEGORY_GROUPS: CatGroup[] = [
  {
    title: "Computadores",
    items: [
      { label: "Notebook", slug: "notebook" },
      { label: "Monitor", slug: "monitor" },
      { label: "Hardware", slug: "hardware" },
      { label: "Acessórios", slug: "acessorios" },
      { label: "Console", slug: "console" },
    ],
  },
  {
    title: "Celulares & Wearables",
    items: [
      { label: "Smartphone", slug: "smartphone" },
      { label: "Tablet", slug: "tablet" },
      { label: "Smartwatch", slug: "smartwatch" },
    ],
  },
  {
    title: "Áudio & TV",
    items: [
      { label: "Fone / Áudio", slug: "fone-audio" },
      { label: "TV", slug: "tv" },
    ],
  },
  {
    title: "Casa",
    items: [
      { label: "Casa Inteligente", slug: "casa-inteligente" },
    ],
  },
]

export function Header() {
  const [modalOpen, setModalOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-4 lg:px-12">
        <Link
          href="/"
          className="shrink-0 text-lg font-bold text-primary transition-colors hover:text-primary-hover"
        >
          TitusHouse
        </Link>

        <SearchBar />

        <nav className="hidden items-center gap-1 lg:flex">
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
          >
            <Grid3X3 size={16} />
            Categorias
            <ChevronDown size={14} />
          </button>

          <Link
            href="/sobre"
            className="rounded px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
          >
            Sobre
          </Link>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="ml-auto rounded p-2 text-text-secondary hover:bg-bg-secondary lg:hidden"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-20 px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false)
          }}
        >
          <div className="w-full max-w-2xl rounded-xl border border-border bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-lg font-semibold text-text-primary">
                Categorias
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded p-1 text-text-tertiary hover:text-text-primary transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6">
              {CATEGORY_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                    {group.title}
                  </p>
                  <ul className="space-y-1">
                    {group.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/cat/${item.slug}`}
                          onClick={() => setModalOpen(false)}
                          className="block rounded px-2 py-1.5 text-sm text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="border-t border-border px-6 py-3">
              <Link
                href="/"
                onClick={() => setModalOpen(false)}
                className="text-sm font-medium text-primary transition-colors hover:text-primary-hover"
              >
                Ver todas as ofertas →
              </Link>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="border-t border-border bg-white p-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {CATEGORY_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="mb-1 mt-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                  {group.title}
                </p>
                {group.items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/cat/${item.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
            <hr className="my-3 border-border" />
            <Link
              href="/sobre"
              onClick={() => setMobileOpen(false)}
              className="rounded px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
            >
              Sobre
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
