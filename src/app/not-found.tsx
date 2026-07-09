import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-32 text-center">
      <h1 className="text-4xl font-bold text-text-primary">
        Página não encontrada
      </h1>
      <p className="max-w-sm text-text-secondary">
        A página que você procura não existe ou foi removida.
      </p>
      <Link
        href="/"
        className="rounded-xl bg-cta px-6 py-3 text-base font-semibold text-cta-text transition-all hover:bg-cta-hover"
      >
        Voltar para Home
      </Link>
    </div>
  )
}
