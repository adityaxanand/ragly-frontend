"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Send, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { CodeBlock } from "@/components/code-block"
import { SourceCitation } from "@/components/source-citation"
import { RaglyLogo } from "@/components/landing/ragly-logo"
import { mockChats, createNewChat, suggestedQueries, type Message, type ChatSession } from "@/lib/mock-data"

interface ChatViewProps {
  chatId: string
  onChatChange: (chatId: string) => void
}

// Simulated responses for demo
const demoResponses: Record<
  string,
  { content: string; sources?: Message["sources"]; codeBlocks?: Message["codeBlocks"] }
> = {
  payment: {
    content:
      "The payment system uses Stripe for processing transactions. The `PaymentService` class in `src/payments/` handles all payment-related operations including:\n\n**1. Payment Intent Creation**\nCreates Stripe PaymentIntents for secure checkout flows.\n\n**2. Webhook Processing**\nHandles Stripe webhook events for payment confirmations and failures.\n\n**3. Refund Management**\nProcesses refunds and updates order status accordingly.",
    sources: [
      { file: "src/payments/stripe_client.py", startLine: 22, endLine: 58, preview: "class PaymentService:" },
      { file: "src/payments/webhook_handler.py", startLine: 15, endLine: 89, preview: "def handle_webhook(event):" },
    ],
  },
  cache: {
    content:
      "The caching system implements a multi-layer caching strategy:\n\n**1. In-Memory Cache (L1)**\nUses `functools.lru_cache` for frequently accessed data with automatic eviction.\n\n**2. Redis Cache (L2)**\nDistributed caching with Redis for session data and API responses.\n\n**3. Database Query Cache**\nSQLAlchemy query caching for expensive database operations.",
    sources: [
      { file: "src/cache/memory_cache.py", startLine: 10, endLine: 45, preview: "@lru_cache(maxsize=1000)" },
      { file: "src/cache/redis_client.py", startLine: 8, endLine: 62, preview: "class RedisCache:" },
    ],
  },
  default: {
    content:
      "I found relevant information in your codebase. The implementation follows standard patterns with proper separation of concerns. Let me know if you'd like me to dive deeper into any specific aspect.",
    sources: [{ file: "src/main.py", startLine: 1, endLine: 50, preview: "# Main application entry point" }],
  },
}

export function ChatView({ chatId, onChatChange }: ChatViewProps) {
  const [chats, setChats] = useState<Record<string, ChatSession>>(mockChats)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const currentChat = chats[chatId] || createNewChat(chatId)

  useEffect(() => {
    if (!chats[chatId]) {
      setChats((prev) => ({ ...prev, [chatId]: createNewChat(chatId) }))
    }
  }, [chatId, chats])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [currentChat.messages, isLoading])

  const getResponse = (query: string) => {
    const lowerQuery = query.toLowerCase()
    if (lowerQuery.includes("payment") || lowerQuery.includes("stripe") || lowerQuery.includes("checkout")) {
      return demoResponses["payment"]
    }
    if (lowerQuery.includes("cache") || lowerQuery.includes("redis") || lowerQuery.includes("memory")) {
      return demoResponses["cache"]
    }
    return demoResponses["default"]
  }

  const handleSubmit = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setChats((prev) => ({
      ...prev,
      [chatId]: {
        ...currentChat,
        messages: [...currentChat.messages, userMessage],
        updatedAt: new Date(),
        title: currentChat.messages.length <= 1 ? input.slice(0, 30) + "..." : currentChat.title,
      },
    }))

    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const response = getResponse(input)
      const assistantMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: response.content,
        timestamp: new Date(),
        sources: response.sources,
        codeBlocks: response.codeBlocks,
      }

      setChats((prev) => ({
        ...prev,
        [chatId]: {
          ...prev[chatId],
          messages: [...prev[chatId].messages, assistantMessage],
          updatedAt: new Date(),
        },
      }))
      setIsLoading(false)
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleReset = () => {
    setChats((prev) => ({
      ...prev,
      [chatId]: createNewChat(chatId),
    }))
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-4">
        <div className="mx-auto max-w-3xl py-8">
          {currentChat.messages.map((message) => (
            <div key={message.id} className={cn("mb-6", message.role === "user" && "flex justify-end")}>
              {message.role === "user" ? (
                <div className="max-w-[80%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-primary-foreground">
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <RaglyLogo size="sm" className="shrink-0" />
                    <div className="min-w-0 flex-1 space-y-4">
                      <div className="prose prose-sm max-w-none text-foreground">
                        {message.content.split("\n\n").map((paragraph, i) => (
                          <p key={i} className="text-sm leading-relaxed text-foreground/90">
                            {paragraph.split("**").map((part, j) =>
                              j % 2 === 1 ? (
                                <strong key={j} className="font-semibold text-foreground">
                                  {part}
                                </strong>
                              ) : (
                                part
                              ),
                            )}
                          </p>
                        ))}
                      </div>

                      {/* Code Blocks */}
                      {message.codeBlocks?.map((block, i) => (
                        <CodeBlock key={i} code={block.code} language={block.language} file={block.file} />
                      ))}

                      {/* Source Citations */}
                      {message.sources && message.sources.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Sources</p>
                          <div className="flex flex-wrap gap-2">
                            {message.sources.map((source, i) => (
                              <SourceCitation key={i} source={source} />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Loading State */}
          {isLoading && (
            <div className="mb-6 flex items-start gap-3">
              <RaglyLogo size="sm" className="shrink-0 animate-pulse" />
              <div className="flex items-center gap-1 pt-2">
                <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50 [animation-delay:-0.3s]" />
                <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50 [animation-delay:-0.15s]" />
                <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Suggested Queries */}
      {currentChat.messages.length <= 1 && (
        <div className="border-t border-border bg-muted/30 px-4 py-3">
          <div className="mx-auto max-w-3xl">
            <p className="mb-2 text-xs text-muted-foreground">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQueries.slice(0, 4).map((query, i) => (
                <button
                  key={i}
                  onClick={() => setInput(query)}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-accent"
                >
                  {query}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="border-t border-border bg-card p-4">
        <div className="mx-auto max-w-3xl">
          <div className="relative flex items-end gap-2 rounded-xl border border-border bg-muted/30 p-2 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about your codebase..."
              className="min-h-[44px] max-h-32 flex-1 resize-none border-0 bg-transparent px-2 py-2 text-sm focus-visible:ring-0"
              rows={1}
            />
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 shrink-0"
              onClick={handleReset}
              title="Reset conversation"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!input.trim() || isLoading}
              size="icon"
              className="h-9 w-9 shrink-0 rounded-lg"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            RAGly retrieves answers grounded in your codebase with source citations
          </p>
        </div>
      </div>
    </div>
  )
}
