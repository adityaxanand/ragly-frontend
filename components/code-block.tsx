"use client"

import { useState } from "react"
import { Copy, Check, FileCode } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CodeBlockProps {
  code: string
  language: string
  file?: string
}

export function CodeBlock({ code, language, file }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Simple syntax highlighting for Python
  const highlightCode = (code: string) => {
    const keywords = [
      "def",
      "class",
      "return",
      "if",
      "else",
      "for",
      "while",
      "import",
      "from",
      "as",
      "try",
      "except",
      "with",
      "async",
      "await",
      "None",
      "True",
      "False",
      "not",
      "and",
      "or",
      "in",
    ]
    const builtins = [
      "print",
      "len",
      "str",
      "int",
      "float",
      "list",
      "dict",
      "set",
      "tuple",
      "range",
      "type",
      "Optional",
    ]

    return code.split("\n").map((line, lineIndex) => {
      // Handle comments
      const commentIndex = line.indexOf("#")
      let codePart = line
      let commentPart = ""

      if (commentIndex !== -1) {
        codePart = line.slice(0, commentIndex)
        commentPart = line.slice(commentIndex)
      }

      // Handle strings
      const parts: Array<{ type: string; content: string }> = []

      // Split by strings first
      const stringRegex = /("""[\s\S]*?"""|'''[\s\S]*?'''|"[^"]*"|'[^']*')/g
      let match
      let lastIndex = 0

      while ((match = stringRegex.exec(codePart)) !== null) {
        if (match.index > lastIndex) {
          parts.push({ type: "code", content: codePart.slice(lastIndex, match.index) })
        }
        parts.push({ type: "string", content: match[0] })
        lastIndex = match.index + match[0].length
      }

      if (lastIndex < codePart.length) {
        parts.push({ type: "code", content: codePart.slice(lastIndex) })
      }

      return (
        <div key={lineIndex} className="table-row">
          <span className="table-cell select-none pr-4 text-right text-muted-foreground/50">{lineIndex + 1}</span>
          <span className="table-cell">
            {parts.map((part, i) => {
              if (part.type === "string") {
                return (
                  <span key={i} className="text-chart-4">
                    {part.content}
                  </span>
                )
              }

              // Highlight keywords and builtins in code parts
              const tokens = part.content.split(/(\s+|[(){}[\]:,=.@])/g)

              return (
                <span key={i}>
                  {tokens.map((token, j) => {
                    if (keywords.includes(token)) {
                      return (
                        <span key={j} className="text-primary">
                          {token}
                        </span>
                      )
                    }
                    if (builtins.includes(token)) {
                      return (
                        <span key={j} className="text-chart-2">
                          {token}
                        </span>
                      )
                    }
                    if (/^[A-Z][a-zA-Z]*$/.test(token)) {
                      return (
                        <span key={j} className="text-chart-3">
                          {token}
                        </span>
                      )
                    }
                    if (/^\d+$/.test(token)) {
                      return (
                        <span key={j} className="text-chart-5">
                          {token}
                        </span>
                      )
                    }
                    return token
                  })}
                </span>
              )
            })}
            {commentPart && <span className="text-muted-foreground/60">{commentPart}</span>}
          </span>
        </div>
      )
    })
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2">
        <div className="flex items-center gap-2">
          <FileCode className="h-4 w-4 text-muted-foreground" />
          {file && <span className="font-mono text-xs text-muted-foreground">{file}</span>}
          {!file && <span className="text-xs text-muted-foreground">{language}</span>}
        </div>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleCopy}>
          {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
        </Button>
      </div>

      {/* Code Content */}
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-sm leading-relaxed">
          <code className="table">{highlightCode(code)}</code>
        </pre>
      </div>
    </div>
  )
}
