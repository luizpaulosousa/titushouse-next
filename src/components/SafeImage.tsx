"use client"

import { useRef, useState } from "react"

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' fill='%23f1f5f9'%3E%3Crect width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-size='14' font-family='sans-serif'%3ESem imagem%3C/text%3E%3C/svg%3E"

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  ...props
}: SafeImageProps) {
  const [retry, setRetry] = useState(0)
  const triedFallback = useRef(false)

  const currentSrc =
    retry === 0 ? (src ?? PLACEHOLDER)
    : retry === 1 && fallbackSrc ? fallbackSrc
    : PLACEHOLDER

  function handleError() {
    if (retry === 0 && fallbackSrc && !triedFallback.current) {
      triedFallback.current = true
      setRetry(1)
    } else {
      setRetry(2)
    }
  }

  function handleLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    if (e.currentTarget.naturalWidth === 0) handleError()
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={handleError}
      onLoad={handleLoad}
      {...props}
    />
  )
}
