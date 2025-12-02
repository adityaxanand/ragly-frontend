"use client"

import { cn } from "@/lib/utils"

interface RaglyLogoProps {
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
  animated?: boolean
}

export function RaglyLogo({ className, size = "md", animated = false }: RaglyLogoProps) {
  const sizes = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
    xl: "h-14 w-14",
  }

  return (
    <div
      className={cn(
        sizes[size],
        "relative rounded-xl bg-primary flex items-center justify-center overflow-hidden",
        className,
      )}
    >
      <svg viewBox="0 0 40 40" className="h-[70%] w-[70%]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Vector nodes representing RAG retrieval */}
        <circle cx="10" cy="10" r="3" className="fill-primary-foreground/90" />
        <circle cx="30" cy="10" r="3" className="fill-primary-foreground/90" />
        <circle cx="10" cy="30" r="3" className="fill-primary-foreground/90" />
        <circle cx="30" cy="30" r="3" className="fill-primary-foreground/90" />

        {/* Connection lines representing retrieval paths */}
        <path
          d="M10 10 L20 20 M30 10 L20 20 M10 30 L20 20 M30 30 L20 20"
          className={cn("stroke-primary-foreground/60", animated && "animate-pulse")}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Center node - the AI core */}
        <circle cx="20" cy="20" r="5" className="fill-primary-foreground" />

        {/* Inner spark representing generation */}
        <path
          d="M20 16 L21 19 L24 19 L21.5 21 L22.5 24 L20 22 L17.5 24 L18.5 21 L16 19 L19 19 Z"
          className={cn("fill-primary", animated && "animate-spin")}
          style={{ transformOrigin: "20px 20px", animationDuration: "3s" }}
        />
      </svg>
    </div>
  )
}
