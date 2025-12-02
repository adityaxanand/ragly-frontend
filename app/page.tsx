"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing/landing-page"
import { AppShell } from "@/components/app/app-shell"

export default function Home() {
  const [showApp, setShowApp] = useState(false)

  if (showApp) {
    return <AppShell onBackToLanding={() => setShowApp(false)} />
  }

  return <LandingPage onGetStarted={() => setShowApp(true)} />
}
