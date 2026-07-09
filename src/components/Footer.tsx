import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary py-8">
      <div className="mx-auto max-w-[1200px] px-4 text-center text-sm text-text-secondary lg:px-12">
        <p className="mb-2 text-xs">
          Links de afiliado Amazon. Podemos receber comissão por vendas. Você não
          paga nada a mais.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/sobre"
            className="transition-colors hover:text-primary"
          >
            Sobre
          </Link>
          <Link
            href="/sobre"
            className="transition-colors hover:text-primary"
          >
            Transparência de afiliado
          </Link>
        </div>
        <p className="mt-4 text-xs text-text-tertiary">
          TitusHouse © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
