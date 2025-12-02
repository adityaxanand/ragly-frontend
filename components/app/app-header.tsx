"use client"

import { GitBranch, Settings, ChevronDown, Bell, HelpCircle, Home, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { RaglyLogo } from "@/components/landing/ragly-logo"
import type { ViewType } from "./app-shell"

interface AppHeaderProps {
  currentRepo: string
  onRepoChange: (repo: string) => void
  currentView: ViewType
  onViewChange: (view: ViewType) => void
  onBackToLanding: () => void
}

const repositories = [
  { name: "vercel/next.js", branch: "main" },
  { name: "facebook/react", branch: "main" },
  { name: "microsoft/vscode", branch: "main" },
]

export function AppHeader({ currentRepo, onRepoChange, currentView, onViewChange, onBackToLanding }: AppHeaderProps) {
  const currentBranch = repositories.find((r) => r.name === currentRepo)?.branch || "main"

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4">
      <div className="flex items-center gap-4">
        {/* Logo - clickable to go back */}
        <button onClick={onBackToLanding} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <RaglyLogo size="md" />
          <span className="text-lg font-semibold tracking-tight">RAGly</span>
        </button>

        <div className="h-5 w-px bg-border" />

        {/* Repository Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 gap-2 px-3 text-sm font-medium">
              <GitBranch className="h-4 w-4 text-muted-foreground" />
              <span className="text-foreground">{currentRepo}</span>
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs font-normal">
                {currentBranch}
              </Badge>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            {repositories.map((repo) => (
              <DropdownMenuItem key={repo.name} className="gap-2" onClick={() => onRepoChange(repo.name)}>
                <GitBranch className="h-4 w-4" />
                {repo.name}
                {repo.name === currentRepo && (
                  <Badge variant="secondary" className="ml-auto text-xs">
                    Active
                  </Badge>
                )}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 text-primary">
              <span className="text-lg leading-none">+</span>
              Connect Repository
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-1">
        <Button
          variant={currentView === "help" ? "secondary" : "ghost"}
          size="icon"
          className="h-8 w-8"
          onClick={() => onViewChange("help")}
        >
          <HelpCircle className="h-4 w-4 text-muted-foreground" />
        </Button>
        <Button
          variant={currentView === "notifications" ? "secondary" : "ghost"}
          size="icon"
          className="h-8 w-8 relative"
          onClick={() => onViewChange("notifications")}
        >
          <Bell className="h-4 w-4 text-muted-foreground" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary" />
        </Button>
        <Button
          variant={currentView === "settings" ? "secondary" : "ghost"}
          size="icon"
          className="h-8 w-8"
          onClick={() => onViewChange("settings")}
        >
          <Settings className="h-4 w-4 text-muted-foreground" />
        </Button>

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-2 h-8 w-8 rounded-full bg-primary/20 ring-2 ring-primary/30 hover:ring-primary/50 transition-all flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => onViewChange("profile")} className="gap-2">
              <User className="h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onViewChange("settings")} className="gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onBackToLanding} className="gap-2">
              <Home className="h-4 w-4" />
              Back to Home
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
