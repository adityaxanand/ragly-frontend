"use client"

import { useState } from "react"
import { GitBranch, Settings, ChevronDown, Sparkles, Bell, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

export function Header() {
  const [currentRepo] = useState("vercel/next.js")

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4">
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight">RAGly</span>
        </div>

        <div className="h-5 w-px bg-border" />

        {/* Repository Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 gap-2 px-3 text-sm font-medium">
              <GitBranch className="h-4 w-4 text-muted-foreground" />
              <span className="text-foreground">{currentRepo}</span>
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs font-normal">
                main
              </Badge>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            <DropdownMenuItem className="gap-2">
              <GitBranch className="h-4 w-4" />
              vercel/next.js
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2">
              <GitBranch className="h-4 w-4" />
              facebook/react
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 text-primary">
              <span className="text-lg leading-none">+</span>
              Connect Repository
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <HelpCircle className="h-4 w-4 text-muted-foreground" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Bell className="h-4 w-4 text-muted-foreground" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Settings className="h-4 w-4 text-muted-foreground" />
        </Button>
        <div className="ml-2 h-8 w-8 rounded-full bg-primary/20 ring-2 ring-primary/30" />
      </div>
    </header>
  )
}
