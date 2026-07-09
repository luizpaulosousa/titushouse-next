export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-lg border border-border bg-bg-card p-4">
      <div className="mb-3 aspect-video rounded bg-bg-secondary" />
      <div className="mb-2 h-3 w-20 rounded bg-bg-secondary" />
      <div className="mb-1 h-5 w-3/4 rounded bg-bg-secondary" />
      <div className="mb-2 h-4 w-1/2 rounded bg-bg-secondary" />
      <div className="mb-2 h-7 w-1/3 rounded bg-bg-secondary" />
      <div className="h-4 w-24 rounded bg-bg-secondary" />
    </div>
  )
}
