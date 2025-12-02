"use client"

import { useState } from "react"
import { User, Mail, Calendar, GitBranch, MessageSquare, Camera, Edit2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { userProfile } from "@/lib/mock-data"

export function ProfileView() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState(userProfile)

  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Profile</h2>
            <p className="text-muted-foreground">Manage your account information</p>
          </div>
          <Button
            variant={isEditing ? "default" : "outline"}
            onClick={() => setIsEditing(!isEditing)}
            className="gap-2"
          >
            <Edit2 className="h-4 w-4" />
            {isEditing ? "Save" : "Edit Profile"}
          </Button>
        </div>

        {/* Profile Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="relative mb-4">
                <div className="h-24 w-24 rounded-full bg-primary/20 flex items-center justify-center ring-4 ring-primary/30">
                  <User className="h-12 w-12 text-primary" />
                </div>
                {isEditing && (
                  <button className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                    <Camera className="h-4 w-4" />
                  </button>
                )}
              </div>

              {isEditing ? (
                <Input
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="text-center text-xl font-semibold mb-2 max-w-xs"
                />
              ) : (
                <h3 className="text-xl font-semibold mb-2">{profile.name}</h3>
              )}

              <Badge variant="secondary" className="mb-4">
                {profile.role}
              </Badge>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                {isEditing ? (
                  <Input
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="max-w-xs"
                  />
                ) : (
                  <span>{profile.email}</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6 text-center">
              <GitBranch className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-semibold">{profile.repositories}</p>
              <p className="text-sm text-muted-foreground">Repositories</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <MessageSquare className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-semibold">{profile.totalQueries}</p>
              <p className="text-sm text-muted-foreground">Total Queries</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Calendar className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-semibold">Dec</p>
              <p className="text-sm text-muted-foreground">Member Since</p>
            </CardContent>
          </Card>
        </div>

        {/* Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your recent queries and interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { query: "How does authentication work?", time: "2 min ago", repo: "vercel/next.js" },
                { query: "Explain the payment gateway", time: "15 min ago", repo: "vercel/next.js" },
                { query: "Database schema overview", time: "1 hour ago", repo: "facebook/react" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div>
                    <p className="font-medium text-sm">{item.query}</p>
                    <p className="text-xs text-muted-foreground">{item.repo}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
