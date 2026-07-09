import Link from "next/link"

interface Crumb {
  label: string
  href: string
}

interface BreadcrumbProps {
  items: Crumb[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-3">
      <ol className="flex items-center gap-2 text-sm">
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <li key={item.href} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden className="text-text-tertiary">
                  ›
                </span>
              )}
              {isLast ? (
                <span className="text-text-primary">{item.label}</span>
              ) : (
                <Link
                  href={item.href}
                  className="text-text-secondary transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
