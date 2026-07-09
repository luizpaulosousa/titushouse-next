import { Star } from "lucide-react"

interface ProductRatingProps {
  rating: number | null
  count: number | null
  className?: string
}

export function ProductRating({
  rating,
  count,
  className = "",
}: ProductRatingProps) {
  if (rating === null || rating === 0) {
    return (
      <span className={`text-xs text-text-tertiary ${className}`}>
        Sem avaliações
      </span>
    )
  }

  const full = Math.round(rating)

  return (
    <div
      className={`flex items-center gap-1 ${className}`}
      aria-label={`${rating} de 5 estrelas${count ? `, ${count} avaliações` : ""}`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          className={i <= full ? "fill-star-filled text-star-filled" : "text-star-empty"}
          aria-hidden
        />
      ))}
      {count !== null && (
        <span className="ml-0.5 text-xs text-text-secondary">({count})</span>
      )}
    </div>
  )
}
