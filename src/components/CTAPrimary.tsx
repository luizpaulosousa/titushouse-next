import Link from "next/link"

interface CTAPrimaryProps {
  href: string
  children: React.ReactNode
  fullWidth?: boolean
  className?: string
}

export function CTAPrimary({
  href,
  children,
  fullWidth = false,
  className = "",
}: CTAPrimaryProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener sponsored"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-cta px-6 py-3 text-base font-semibold text-cta-text shadow-sm transition-all hover:bg-cta-hover hover:shadow-md focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 active:scale-[0.98] ${fullWidth ? "w-full" : ""} ${className}`}
    >
      {children}
    </Link>
  )
}
