"use client"

import { useState } from "react"
import { MessageSquare, FolderTree, Database, Activity, Clock, Search, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

const navItems = [
  { icon: MessageSquare, label: "Chat", count: null, active: true },
  { icon: FolderTree, label: "Explorer", count: null, active: false },
  { icon: Database, label: "Vector Store", count: "12.4k", active: false },
  { icon: Activity, label: "Pipeline", count: null, active: false },
]

const recentChats = [
  { id: 1, title: "How does authentication work?", time: "2m ago" },
  { id: 2, title: "Explain the payment gateway", time: "15m ago" },
  { id: 3, title: "Where is user validation?", time: "1h ago" },
  { id: 4, title: "Router configuration help", time: "3h ago" },
  { id: 5, title: "Database schema overview", time: "Yesterday" },
]

export function Sidebar() {
  const [activeNav, setActiveNav] = useState("Chat")

  return (
    <aside className="flex w-64 flex-col border-r border-border bg-sidebar">
      {/* Search */}
      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search codebase..." className="h-9 bg-muted/50 pl-9 text-sm" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 px-3">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant={activeNav === item.label ? "secondary" : "ghost"}
            className={cn("h-9 w-full justify-start gap-3 px-3", activeNav === item.label && "bg-accent")}
            onClick={() => setActiveNav(item.label)}
          >
            <item.icon className={cn("h-4 w-4", activeNav === item.label ? "text-primary" : "text-muted-foreground")} />
            <span className="flex-1 text-left text-sm">{item.label}</span>
            {item.count && <span className="text-xs text-muted-foreground">{item.count}</span>}
          </Button>
        ))}
      </nav>

      <div className="my-4 border-t border-border" />

      {/* Recent Chats */}
      <div className="flex items-center justify-between px-4 pb-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Recent</span>
        <Clock className="h-3 w-3 text-muted-foreground" />
      </div>

      <ScrollArea className="flex-1 px-3">
        <div className="space-y-1 pb-4">
          {recentChats.map((chat) => (
            <button
              key={chat.id}
              className="group flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left transition-colors hover:bg-accent"
            >
              <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{chat.title}</p>
                <p className="text-xs text-muted-foreground">{chat.time}</p>
              </div>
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
