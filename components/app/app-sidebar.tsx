"use client"

import type React from "react"

import { useState } from "react"
import { MessageSquare, FolderTree, Database, Activity, Clock, Search, ChevronRight, Plus, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { ViewType } from "./app-shell"

const navItems: { icon: typeof MessageSquare; label: string; view: ViewType; count?: string }[] = [
  { icon: MessageSquare, label: "Chat", view: "chat" },
  { icon: FolderTree, label: "Explorer", view: "explorer" },
  { icon: Database, label: "Vector Store", view: "vector-store", count: "12.4k" },
  { icon: Activity, label: "Pipeline", view: "pipeline" },
]

interface ChatHistory {
  id: string
  title: string
  time: string
  preview: string
}

const initialChats: ChatHistory[] = [
  { id: "chat-1", title: "Authentication system", time: "2m ago", preview: "How does the auth work?" },
  { id: "chat-2", title: "Payment gateway", time: "15m ago", preview: "Explain the payment flow" },
  { id: "chat-3", title: "User validation", time: "1h ago", preview: "Where is validation logic?" },
  { id: "chat-4", title: "Router configuration", time: "3h ago", preview: "Help with router config" },
  { id: "chat-5", title: "Database schema", time: "Yesterday", preview: "Overview of DB schema" },
]

interface AppSidebarProps {
  currentView: ViewType
  onViewChange: (view: ViewType) => void
  currentChatId: string
  onChatSelect: (chatId: string) => void
}

export function AppSidebar({ currentView, onViewChange, currentChatId, onChatSelect }: AppSidebarProps) {
  const [chats, setChats] = useState<ChatHistory[]>(initialChats)
  const [searchQuery, setSearchQuery] = useState("")
  const [hoveredChat, setHoveredChat] = useState<string | null>(null)

  const filteredChats = chats.filter(
    (chat) =>
      chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.preview.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleNewChat = () => {
    const newChat: ChatHistory = {
      id: `chat-${Date.now()}`,
      title: "New conversation",
      time: "Just now",
      preview: "Start a new conversation",
    }
    setChats([newChat, ...chats])
    onChatSelect(newChat.id)
    onViewChange("chat")
  }

  const handleDeleteChat = (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setChats(chats.filter((c) => c.id !== chatId))
    if (currentChatId === chatId && chats.length > 1) {
      const remaining = chats.filter((c) => c.id !== chatId)
      onChatSelect(remaining[0]?.id || "chat-1")
    }
  }

  return (
    <aside className="flex w-64 flex-col border-r border-border bg-sidebar">
      {/* Search */}
      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search codebase..."
            className="h-9 bg-muted/50 pl-9 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 px-3">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant={currentView === item.view ? "secondary" : "ghost"}
            className={cn("h-9 w-full justify-start gap-3 px-3", currentView === item.view && "bg-accent")}
            onClick={() => onViewChange(item.view)}
          >
            <item.icon
              className={cn("h-4 w-4", currentView === item.view ? "text-primary" : "text-muted-foreground")}
            />
            <span className="flex-1 text-left text-sm">{item.label}</span>
            {item.count && <span className="text-xs text-muted-foreground">{item.count}</span>}
          </Button>
        ))}
      </nav>

      <div className="my-4 border-t border-border" />

      {/* Recent Chats */}
      <div className="flex items-center justify-between px-4 pb-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Recent</span>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleNewChat}>
            <Plus className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
          <Clock className="h-3 w-3 text-muted-foreground" />
        </div>
      </div>

      <ScrollArea className="flex-1 px-3">
        <div className="space-y-1 pb-4">
          {filteredChats.map((chat) => (
            <button
              key={chat.id}
              className={cn(
                "group flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left transition-colors",
                currentChatId === chat.id && currentView === "chat" ? "bg-accent" : "hover:bg-accent/50",
              )}
              onClick={() => {
                onChatSelect(chat.id)
                onViewChange("chat")
              }}
              onMouseEnter={() => setHoveredChat(chat.id)}
              onMouseLeave={() => setHoveredChat(null)}
            >
              <ChevronRight
                className={cn(
                  "h-3 w-3 shrink-0 text-muted-foreground transition-all",
                  currentChatId === chat.id && currentView === "chat"
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100",
                )}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{chat.title}</p>
                <p className="text-xs text-muted-foreground">{chat.time}</p>
              </div>
              {hoveredChat === chat.id && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 shrink-0 opacity-0 group-hover:opacity-100"
                  onClick={(e) => handleDeleteChat(chat.id, e)}
                >
                  <Trash2 className="h-3 w-3 text-muted-foreground hover:text-destructive" />
                </Button>
              )}
            </button>
          ))}
        </div>
      </ScrollArea>

      {/* Status Footer */}
      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2">
          <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-muted-foreground">Index up to date</span>
          <span className="ml-auto text-xs text-muted-foreground">12.4k chunks</span>
        </div>
      </div>
    </aside>
  )
}
