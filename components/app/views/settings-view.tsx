"use client"

import { useState } from "react"
import { Moon, Sun, Monitor, Save } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { defaultSettings, type Settings } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function SettingsView() {
  const [settings, setSettings] = useState<Settings>(defaultSettings)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Settings</h2>
            <p className="text-muted-foreground">Configure RAGly preferences and behavior</p>
          </div>
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            {saved ? "Saved!" : "Save Changes"}
          </Button>
        </div>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize how RAGly looks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Theme</Label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "light", icon: Sun, label: "Light" },
                  { value: "dark", icon: Moon, label: "Dark" },
                  { value: "system", icon: Monitor, label: "System" },
                ].map((theme) => (
                  <button
                    key={theme.value}
                    onClick={() => setSettings({ ...settings, theme: theme.value as Settings["theme"] })}
                    className={cn(
                      "flex flex-col items-center gap-2 p-4 rounded-lg border transition-colors",
                      settings.theme === theme.value ? "border-primary bg-primary/5" : "border-border hover:bg-accent",
                    )}
                  >
                    <theme.icon className="h-5 w-5" />
                    <span className="text-sm">{theme.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Model */}
        <Card>
          <CardHeader>
            <CardTitle>AI Configuration</CardTitle>
            <CardDescription>Configure the language model and retrieval settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Language Model</Label>
              <Select value={settings.model} onValueChange={(v) => setSettings({ ...settings, model: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpt-4">GPT-4</SelectItem>
                  <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                  <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                  <SelectItem value="claude-3">Claude 3</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Chunk Size</Label>
                <span className="text-sm text-muted-foreground">{settings.chunkSize} tokens</span>
              </div>
              <Slider
                value={[settings.chunkSize]}
                onValueChange={([v]) => setSettings({ ...settings, chunkSize: v })}
                min={128}
                max={1024}
                step={64}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Top-K Results</Label>
                <span className="text-sm text-muted-foreground">{settings.topK} chunks</span>
              </div>
              <Slider
                value={[settings.topK]}
                onValueChange={([v]) => setSettings({ ...settings, topK: v })}
                min={1}
                max={10}
                step={1}
              />
            </div>
          </CardContent>
        </Card>

        {/* Indexing */}
        <Card>
          <CardHeader>
            <CardTitle>Indexing</CardTitle>
            <CardDescription>Configure automatic indexing behavior</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Index on File Changes</Label>
                <p className="text-sm text-muted-foreground">Automatically re-index when files are modified</p>
              </div>
              <Switch
                checked={settings.autoIndex}
                onCheckedChange={(v) => setSettings({ ...settings, autoIndex: v })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Desktop Notifications</Label>
                <p className="text-sm text-muted-foreground">Show notifications for indexing events</p>
              </div>
              <Switch
                checked={settings.notifications}
                onCheckedChange={(v) => setSettings({ ...settings, notifications: v })}
              />
            </div>
          </CardContent>
        </Card>

        {/* API Keys */}
        <Card>
          <CardHeader>
            <CardTitle>API Configuration</CardTitle>
            <CardDescription>Manage API keys and endpoints</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>OpenAI API Key</Label>
              <Input type="password" placeholder="sk-..." />
            </div>
            <div className="space-y-2">
              <Label>ChromaDB Endpoint</Label>
              <Input placeholder="http://localhost:8000" defaultValue="http://localhost:8000" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
