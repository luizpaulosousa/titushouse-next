interface BadgeProps {
  children: React.ReactNode
  variant?: "primary" | "success" | "warning" | "info" | "default"
  className?: string
}

const variantMap: Record<string, string> = {
  primary: "bg-primary-light text-primary",
  success: "bg-success text-success-text",
  warning: "bg-warning text-warning-text",
  info: "bg-info text-info-text",
  default: "bg-bg-secondary text-text-secondary",
}

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${variantMap[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
