"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { CodeBlock } from "@/components/code-block"
import { SourceCitation } from "@/components/source-citation"

interface Message {
  id: number
  role: "user" | "assistant"
  content: string
  sources?: Array<{
    file: string
    startLine: number
    endLine: number
    preview: string
  }>
  codeBlocks?: Array<{
    language: string
    code: string
    file?: string
  }>
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content:
      "Hello! I'm RAGly, your AI-powered codebase assistant. I have indexed your repository and I'm ready to help you understand any part of the code. Ask me anything about your codebase!",
  },
  {
    id: 2,
    role: "user",
    content: "How does the authentication system work in this project?",
  },
  {
    id: 3,
    role: "assistant",
    content:
      "The authentication system in this project uses a JWT-based approach with secure HTTP-only cookies. Here's how it works:\n\n**1. User Login Flow**\nWhen a user submits their credentials, the `authenticateUser` function validates them against the database and generates a JWT token.\n\n**2. Token Management**\nThe token is stored in an HTTP-only cookie to prevent XSS attacks. The `AuthMiddleware` class handles token verification on protected routes.\n\n**3. Session Handling**\nThe `SessionManager` class maintains user sessions and handles automatic token refresh before expiration.",
    sources: [
      {
        file: "src/auth/authenticator.py",
        startLine: 45,
        endLine: 78,
        preview: "def authenticate_user(email: str, password: str) -> Optional[User]:",
      },
      {
        file: "src/middleware/auth_middleware.py",
        startLine: 12,
        endLine: 34,
        preview: "class AuthMiddleware:",
      },
      {
        file: "src/session/session_manager.py",
        startLine: 8,
        endLine: 42,
        preview: "class SessionManager:",
      },
    ],
    codeBlocks: [
      {
        language: "python",
        file: "src/auth/authenticator.py",
        code: `def authenticate_user(email: str, password: str) -> Optional[User]:
    """
    Validates user credentials and returns a User object if valid.
    Implements rate limiting and account lockout protection.
    """
    user = db.query(User).filter(User.email == email).first()
    
    if not user or not verify_password(password, user.hashed_password):
        log_failed_attempt(email)
        return None
    
    # Generate JWT token with 24h expiration
    token = create_access_token(
        data={"sub": user.id, "email": user.email},
        expires_delta=timedelta(hours=24)
    )
    
    return UserWithToken(user=user, access_token=token)`,
      },
    ],
  },
]

const suggestedQueries = [
  "Where is the payment gateway integration?",
  "How does the caching system work?",
  "Explain the database schema",
  "Show me the API rate limiting logic",
]

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSubmit = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: messages.length + 2,
        role: "assistant",
        content:
          "I'm analyzing the codebase to find relevant information about your query. This is a demo response - in a real implementation, this would use the RAG pipeline to retrieve relevant code chunks and generate a grounded answer.",
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="flex h-full flex-col">
      {/* Messages Area */}
      <ScrollArea className="flex-1 px-4">
        <div className="mx-auto max-w-3xl py-8">
          {messages.map((message) => (
            <div key={message.id} className={cn("mb-6", message.role === "user" && "flex justify-end")}>
              {message.role === "user" ? (
                <div className="max-w-[80%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-primary-foreground">
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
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
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary animate-pulse" />
              </div>
              <div className="flex items-center gap-1 pt-2">
                <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50 [animation-delay:-0.3s]" />
                <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50 [animation-delay:-0.15s]" />
                <div className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Suggested Queries */}
      {messages.length <= 3 && (
        <div className="border-t border-border bg-muted/30 px-4 py-3">
          <div className="mx-auto max-w-3xl">
            <p className="mb-2 text-xs text-muted-foreground">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQueries.map((query, i) => (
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
