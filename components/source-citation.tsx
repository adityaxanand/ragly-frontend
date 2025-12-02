"use client"

import { FileCode, ExternalLink } from "lucide-react"

interface SourceCitationProps {
  source: {
    file: string
    startLine: number
    endLine: number
    preview: string
  }
}

export function SourceCitation({ source }: SourceCitationProps) {
  return (
    <button className="group flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-left transition-all hover:border-primary/30 hover:bg-accent">
      <FileCode className="h-4 w-4 shrink-0 text-primary" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-mono text-xs text-foreground">{source.file}</p>
        <p className="text-xs text-muted-foreground">
          Lines {source.startLine}-{source.endLine}
        </p>
      </div>
      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
    </button>
  )
}
