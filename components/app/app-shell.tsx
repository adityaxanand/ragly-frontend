"use client"

import { useState } from "react"
import { AppHeader } from "@/components/app/app-header"
import { AppSidebar } from "@/components/app/app-sidebar"
import { ChatView } from "@/components/app/views/chat-view"
import { ExplorerView } from "@/components/app/views/explorer-view"
import { VectorStoreView } from "@/components/app/views/vector-store-view"
import { PipelineView } from "@/components/app/views/pipeline-view"
import { SettingsView } from "@/components/app/views/settings-view"
import { ProfileView } from "@/components/app/views/profile-view"
import { HelpView } from "@/components/app/views/help-view"
import { NotificationsView } from "@/components/app/views/notifications-view"

export type ViewType =
  | "chat"
  | "explorer"
  | "vector-store"
  | "pipeline"
  | "settings"
  | "profile"
  | "help"
  | "notifications"

interface AppShellProps {
  onBackToLanding: () => void
}

export function AppShell({ onBackToLanding }: AppShellProps) {
  const [currentView, setCurrentView] = useState<ViewType>("chat")
  const [currentChatId, setCurrentChatId] = useState<string>("chat-1")
  const [currentRepo, setCurrentRepo] = useState("vercel/next.js")

  const renderView = () => {
    switch (currentView) {
      case "chat":
        return <ChatView chatId={currentChatId} onChatChange={setCurrentChatId} />
      case "explorer":
        return <ExplorerView />
      case "vector-store":
        return <VectorStoreView />
      case "pipeline":
        return <PipelineView />
      case "settings":
        return <SettingsView />
      case "profile":
        return <ProfileView />
      case "help":
        return <HelpView />
      case "notifications":
        return <NotificationsView />
      default:
        return <ChatView chatId={currentChatId} onChatChange={setCurrentChatId} />
    }
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <AppHeader
        currentRepo={currentRepo}
        onRepoChange={setCurrentRepo}
        currentView={currentView}
        onViewChange={setCurrentView}
        onBackToLanding={onBackToLanding}
      />
      <div className="flex flex-1 overflow-hidden">
        <AppSidebar
          currentView={currentView}
          onViewChange={setCurrentView}
          currentChatId={currentChatId}
          onChatSelect={setCurrentChatId}
        />
        <main className="flex-1 overflow-hidden">{renderView()}</main>
      </div>
    </div>
  )
}
