"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import {
  ArrowRight,
  Code2,
  Database,
  Search,
  GitBranch,
  Zap,
  Shield,
  FileText,
  MessageSquare,
  Layers,
  Target,
  ChevronDown,
  Github,
  Twitter,
  Linkedin,
  Play,
  Check,
  X,
  Terminal,
  BookOpen,
  Users,
  Building2,
  Clock,
  Brain,
  Eye,
  Lock,
  RefreshCw,
  ChevronRight,
  Quote,
  ArrowUpRight,
  Copy,
  CheckCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { RaglyLogo } from "./ragly-logo"

interface LandingPageProps {
  onGetStarted: () => void
}

// Interactive code demo data
const demoConversation = [
  {
    type: "user",
    content: "How does the authentication middleware work?",
  },
  {
    type: "assistant",
    content:
      "The authentication middleware in `src/middleware/auth.py` uses JWT tokens to validate requests. Here's how it works:",
    code: `@middleware
async def auth_middleware(request, call_next):
    token = request.headers.get("Authorization")
    if not token:
        raise HTTPException(401, "Missing token")
    
    payload = jwt.decode(token, SECRET_KEY)
    request.state.user = payload
    return await call_next(request)`,
    sources: ["src/middleware/auth.py:15-28", "src/utils/jwt.py:8-22"],
  },
]

// Comparison data
const comparisonFeatures = [
  { feature: "Understands Code Context", ragly: true, grep: false, chatgpt: false },
  { feature: "Source Citations", ragly: true, grep: false, chatgpt: false },
  { feature: "Semantic Search", ragly: true, grep: false, chatgpt: true },
  { feature: "Real-time Indexing", ragly: true, grep: true, chatgpt: false },
  { feature: "Multi-Language Support", ragly: true, grep: true, chatgpt: true },
  { feature: "AST-Based Parsing", ragly: true, grep: false, chatgpt: false },
  { feature: "Privacy-First (Local)", ragly: true, grep: true, chatgpt: false },
  { feature: "Grounded Answers", ragly: true, grep: false, chatgpt: false },
]

// Use cases
const useCases = [
  {
    icon: Users,
    title: "Onboarding New Developers",
    description:
      "Get new team members up to speed 10x faster. They can ask questions and immediately understand how systems work.",
    example: '"How does our payment processing flow work?"',
  },
  {
    icon: RefreshCw,
    title: "Legacy Code Understanding",
    description:
      "Navigate undocumented legacy codebases with ease. RAGly extracts meaning even from code without comments.",
    example: '"What does the OrderProcessor class do?"',
  },
  {
    icon: Building2,
    title: "Architecture Documentation",
    description: "Generate accurate documentation from actual code. Never let docs go stale again.",
    example: '"Explain our microservices architecture"',
  },
  {
    icon: Terminal,
    title: "Debugging & Investigation",
    description: "Trace data flows and understand error paths quickly. Find where bugs might originate.",
    example: '"Where is the user session being invalidated?"',
  },
]

// Testimonials
const testimonials = [
  {
    quote:
      "RAGly cut our onboarding time from 2 weeks to 3 days. New developers can now understand our codebase without constant hand-holding.",
    author: "Sarah Chen",
    role: "Engineering Manager",
    company: "TechCorp",
  },
  {
    quote: "The source citations are a game-changer. I can trust the answers because I can verify them instantly.",
    author: "Marcus Johnson",
    role: "Senior Developer",
    company: "StartupXYZ",
  },
  {
    quote:
      "We migrated a 10-year-old codebase using RAGly. It understood patterns that even our senior devs had forgotten about.",
    author: "Elena Rodriguez",
    role: "Tech Lead",
    company: "Enterprise Inc",
  },
]

// Stats
const stats = [
  { value: "10x", label: "Faster Onboarding" },
  { value: "85%", label: "Time Saved Searching" },
  { value: "100%", label: "Grounded Answers" },
  { value: "50+", label: "Languages Supported" },
]

// FAQ
const faqs = [
  {
    q: "How does RAGly differ from ChatGPT or Copilot?",
    a: "Unlike generic AI tools, RAGly is specifically designed for codebase understanding. It indexes YOUR code and provides answers grounded in YOUR actual source files with citations, eliminating hallucinations.",
  },
  {
    q: "Is my code sent to external servers?",
    a: "RAGly is privacy-first. All indexing happens locally on your machine. Only when you query, the relevant chunks are sent to the LLM. You can also use local LLMs for complete privacy.",
  },
  {
    q: "What programming languages are supported?",
    a: "RAGly supports 50+ languages including Python, JavaScript, TypeScript, Java, Go, Rust, C++, Ruby, and more. Our AST-based parsing adapts to each language's syntax.",
  },
  {
    q: "How long does indexing take?",
    a: "Initial indexing typically takes 1-5 minutes depending on codebase size. After that, RAGly watches for changes and updates incrementally in real-time.",
  },
  {
    q: "Can I use RAGly with private repositories?",
    a: "RAGly works with any Git repository - public or private. It clones locally and indexes without ever exposing your code publicly.",
  },
]

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [scrollY, setScrollY] = useState(0)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const [activeDemoLine, setActiveDemoLine] = useState(0)
  const [copiedCode, setCopiedCode] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [isTyping, setIsTyping] = useState(false)
  const [typedText, setTypedText] = useState("")
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({})

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1, rootMargin: "-50px" },
    )

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  // Demo typing animation
  useEffect(() => {
    const demoQuery = "How does the authentication middleware work?"
    let timeout: NodeJS.Timeout

    const startTyping = () => {
      setIsTyping(true)
      let i = 0
      const typeChar = () => {
        if (i < demoQuery.length) {
          setTypedText(demoQuery.slice(0, i + 1))
          i++
          timeout = setTimeout(typeChar, 50)
        } else {
          setIsTyping(false)
          setTimeout(() => {
            setTypedText("")
            setTimeout(startTyping, 3000)
          }, 5000)
        }
      }
      typeChar()
    }

    const initialDelay = setTimeout(startTyping, 2000)
    return () => {
      clearTimeout(timeout)
      clearTimeout(initialDelay)
    }
  }, [])

  const setRef = useCallback(
    (id: string) => (el: HTMLElement | null) => {
      sectionRefs.current[id] = el
    },
    [],
  )

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`pip install ragly
ragly init ./my-project
ragly query "How does authentication work?"`)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Subtle background pattern */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Navigation */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrollY > 50 ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent",
        )}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <RaglyLogo size="md" />
            <span className="text-lg font-semibold">RAGly</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#demo" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Demo
            </a>
            <a href="#use-cases" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Use Cases
            </a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
          </div>
          <Button onClick={onGetStarted} size="sm" className="gap-2">
            Get Started <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-16">
        <div
          className="max-w-5xl mx-auto text-center"
          style={{ transform: `translateY(${scrollY * 0.1}px)`, opacity: Math.max(0, 1 - scrollY * 0.002) }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Zap className="h-4 w-4" />
            AI-Powered Code Understanding
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Stop Searching.
            <span className="block text-primary">Start Understanding.</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            RAGly uses Retrieval-Augmented Generation to provide accurate, grounded answers about your codebase. Ask
            questions in natural language and get responses backed by actual source citations.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
            <Button onClick={onGetStarted} size="lg" className="gap-2 h-12 px-8 text-base">
              <Play className="h-4 w-4" /> Try Live Demo
            </Button>
            <Button variant="outline" size="lg" className="gap-2 h-12 px-8 text-base bg-transparent">
              <Github className="h-4 w-4" /> View on GitHub
            </Button>
          </div>

          {/* Quick install */}
          <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-card border border-border font-mono text-sm">
              <Terminal className="h-4 w-4 text-muted-foreground" />
              <code>pip install ragly && ragly init .</code>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleCopyCode}>
                {copiedCode ? <CheckCheck className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown className="h-4 w-4" />
        </div>
      </section>

      {/* Problem Statement */}
      <section id="problem" ref={setRef("problem")} className="py-32 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div
            className={cn(
              "transition-all duration-700",
              visibleSections.has("problem") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 text-destructive text-sm mb-4">
                <X className="h-4 w-4" />
                The Problem
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Understanding Code Shouldn't Be This Hard</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Developers spend <span className="text-foreground font-semibold">60% of their time</span> reading and
                understanding code. Traditional tools fall short when it comes to complex, contextual questions.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Search,
                title: "Keyword Search Fails",
                description:
                  "Grep and IDE search can't understand semantic meaning. Searching for 'user authentication' won't find 'login validation'.",
                pain: "Average: 23 minutes per search session",
              },
              {
                icon: FileText,
                title: "Documentation Gets Outdated",
                description:
                  "Static docs quickly become stale, missing critical implementation details and recent changes.",
                pain: "58% of docs are outdated",
              },
              {
                icon: MessageSquare,
                title: "Generic AI Hallucinates",
                description:
                  "Standard LLMs make up plausible-sounding but incorrect answers. They don't know YOUR codebase.",
                pain: "Up to 40% incorrect answers",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={cn(
                  "p-6 rounded-2xl bg-card border border-border transition-all duration-700",
                  visibleSections.has("problem") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                )}
                style={{ transitionDelay: `${i * 100 + 200}ms` }}
              >
                <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.description}</p>
                <div className="text-xs text-destructive font-medium">{item.pain}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution - How RAGly Works */}
      <section id="how-it-works" ref={setRef("how-it-works")} className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={cn(
              "text-center mb-16 transition-all duration-700",
              visibleSections.has("how-it-works") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success text-sm mb-4">
              <Target className="h-4 w-4" />
              The Solution
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">How RAGly Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              RAGly combines intelligent code parsing, semantic understanding, and retrieval-augmented generation to
              answer your questions with 100% grounded accuracy.
            </p>
          </div>

          {/* Pipeline Visualization */}
          <div className="relative">
            {/* Connection Lines */}
            <div className="hidden lg:block absolute top-1/2 left-[12.5%] right-[12.5%] h-0.5 bg-border -translate-y-1/2">
              <div
                className="absolute inset-0 bg-primary/50 animate-pulse"
                style={{ width: "25%", animationDelay: "0s" }}
              />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  icon: Code2,
                  title: "Parse & Chunk",
                  description:
                    "AST-based parsing extracts meaningful code chunks while preserving semantic boundaries and relationships.",
                  detail: "Supports 50+ languages",
                },
                {
                  step: "02",
                  icon: Database,
                  title: "Embed & Store",
                  description:
                    "Generate vector embeddings and store in ChromaDB for lightning-fast semantic retrieval.",
                  detail: "Sub-100ms queries",
                },
                {
                  step: "03",
                  icon: Search,
                  title: "Retrieve",
                  description: "Semantic search finds the most relevant code chunks for your natural language query.",
                  detail: "Context-aware ranking",
                },
                {
                  step: "04",
                  icon: Brain,
                  title: "Generate",
                  description:
                    "LLM generates grounded answers using only retrieved context, with citations to source files.",
                  detail: "Zero hallucinations",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={cn(
                    "relative p-6 rounded-2xl bg-card border border-border transition-all duration-700 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5",
                    visibleSections.has("how-it-works") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                  )}
                  style={{ transitionDelay: `${i * 150 + 200}ms` }}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-4xl font-bold text-muted-foreground/20">{item.step}</span>
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">{item.description}</p>
                    <div className="text-xs font-medium text-primary">{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section id="demo" ref={setRef("demo")} className="py-32 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div
            className={cn(
              "text-center mb-16 transition-all duration-700",
              visibleSections.has("demo") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-4">
              <Play className="h-4 w-4" />
              Live Demo
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">See RAGly in Action</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Watch how RAGly answers questions about a real codebase with accurate, cited responses.
            </p>
          </div>

          {/* Demo Window */}
          <div
            className={cn(
              "relative rounded-2xl bg-card border border-border overflow-hidden shadow-2xl shadow-primary/5 transition-all duration-700",
              visibleSections.has("demo") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            {/* Window Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-destructive/60" />
                <div className="h-3 w-3 rounded-full bg-warning/60" />
                <div className="h-3 w-3 rounded-full bg-success/60" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs text-muted-foreground">RAGly - vercel/next.js</span>
              </div>
              <RaglyLogo size="sm" />
            </div>

            {/* Demo Content */}
            <div className="p-6 min-h-[400px]">
              {/* User Query */}
              <div className="flex justify-end mb-6">
                <div className="max-w-md rounded-2xl rounded-br-md bg-primary px-4 py-3 text-primary-foreground">
                  <p className="text-sm">{typedText || "How does the authentication middleware work?"}</p>
                  {isTyping && (
                    <span className="inline-block w-0.5 h-4 bg-primary-foreground/70 animate-pulse ml-0.5" />
                  )}
                </div>
              </div>

              {/* Assistant Response */}
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <RaglyLogo size="sm" className="h-5 w-5" />
                </div>
                <div className="flex-1 space-y-4">
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    The authentication middleware in{" "}
                    <code className="px-1.5 py-0.5 rounded bg-muted text-xs">src/middleware/auth.py</code> uses JWT
                    tokens to validate requests. Here's how it works:
                  </p>

                  {/* Code Block */}
                  <div className="rounded-xl bg-[#0d1117] border border-border overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-border/50">
                      <span className="text-xs text-muted-foreground">src/middleware/auth.py</span>
                      <span className="text-xs text-muted-foreground">Lines 15-28</span>
                    </div>
                    <pre className="p-4 text-sm overflow-x-auto">
                      <code className="text-[#e6edf3]">
                        <span className="text-[#ff7b72]">@middleware</span>
                        {"\n"}
                        <span className="text-[#ff7b72]">async def</span>{" "}
                        <span className="text-[#d2a8ff]">auth_middleware</span>(request, call_next):{"\n"}
                        {"    "}token = request.headers.get(<span className="text-[#a5d6ff]">"Authorization"</span>)
                        {"\n"}
                        {"    "}
                        <span className="text-[#ff7b72]">if not</span> token:{"\n"}
                        {"        "}
                        <span className="text-[#ff7b72]">raise</span> HTTPException(
                        <span className="text-[#79c0ff]">401</span>,{" "}
                        <span className="text-[#a5d6ff]">"Missing token"</span>){"\n"}
                        {"    "}
                        {"\n"}
                        {"    "}payload = jwt.decode(token, SECRET_KEY){"\n"}
                        {"    "}request.state.user = payload{"\n"}
                        {"    "}
                        <span className="text-[#ff7b72]">return await</span> call_next(request)
                      </code>
                    </pre>
                  </div>

                  {/* Source Citations */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Sources</p>
                    <div className="flex flex-wrap gap-2">
                      {["src/middleware/auth.py:15-28", "src/utils/jwt.py:8-22"].map((source, i) => (
                        <button
                          key={i}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs hover:bg-muted transition-colors"
                        >
                          <FileText className="h-3 w-3 text-primary" />
                          <span>{source}</span>
                          <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Demo CTA */}
          <div className="text-center mt-8">
            <Button onClick={onGetStarted} size="lg" className="gap-2">
              Try It Yourself <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section id="comparison" ref={setRef("comparison")} className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div
            className={cn(
              "text-center mb-16 transition-all duration-700",
              visibleSections.has("comparison") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">How RAGly Compares</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how RAGly stacks up against traditional tools and generic AI assistants.
            </p>
          </div>

          <div
            className={cn(
              "rounded-2xl bg-card border border-border overflow-hidden transition-all duration-700",
              visibleSections.has("comparison") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-6 py-4 text-sm font-medium">Feature</th>
                  <th className="text-center px-4 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <RaglyLogo size="sm" />
                      <span className="text-sm font-semibold">RAGly</span>
                    </div>
                  </th>
                  <th className="text-center px-4 py-4 text-sm font-medium text-muted-foreground">Grep/IDE</th>
                  <th className="text-center px-4 py-4 text-sm font-medium text-muted-foreground">ChatGPT</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="px-6 py-4 text-sm">{row.feature}</td>
                    <td className="text-center px-4 py-4">
                      {row.ragly ? (
                        <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-success/10">
                          <Check className="h-4 w-4 text-success" />
                        </div>
                      ) : (
                        <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-destructive/10">
                          <X className="h-4 w-4 text-destructive" />
                        </div>
                      )}
                    </td>
                    <td className="text-center px-4 py-4">
                      {row.grep ? (
                        <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-success/10">
                          <Check className="h-4 w-4 text-success" />
                        </div>
                      ) : (
                        <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-destructive/10">
                          <X className="h-4 w-4 text-destructive" />
                        </div>
                      )}
                    </td>
                    <td className="text-center px-4 py-4">
                      {row.chatgpt ? (
                        <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-success/10">
                          <Check className="h-4 w-4 text-success" />
                        </div>
                      ) : (
                        <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-destructive/10">
                          <X className="h-4 w-4 text-destructive" />
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" ref={setRef("features")} className="py-32 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div
            className={cn(
              "text-center mb-16 transition-all duration-700",
              visibleSections.has("features") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Powerful Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to understand and navigate complex codebases efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: MessageSquare,
                title: "Natural Language Queries",
                description:
                  "Ask questions about your code in plain English. RAGly understands context, intent, and technical nuance.",
              },
              {
                icon: FileText,
                title: "Source Citations",
                description:
                  "Every answer includes clickable file paths and line numbers. Verify and explore the actual source.",
              },
              {
                icon: GitBranch,
                title: "Multi-Repository Support",
                description:
                  "Connect multiple repositories and query across your entire codebase ecosystem seamlessly.",
              },
              {
                icon: Layers,
                title: "AST-Based Chunking",
                description:
                  "Intelligent parsing preserves code structure and semantic boundaries for superior retrieval accuracy.",
              },
              {
                icon: Zap,
                title: "Real-Time Indexing",
                description:
                  "File watcher detects changes and updates the index automatically. Always up-to-date, never stale.",
              },
              {
                icon: Shield,
                title: "Privacy-First Design",
                description: "Your code stays on your machine. Use local LLMs for complete air-gapped privacy.",
              },
              {
                icon: Eye,
                title: "Visual Code Explorer",
                description: "Browse your indexed codebase visually. See relationships, dependencies, and hot spots.",
              },
              {
                icon: Clock,
                title: "Query History",
                description: "Full conversation history with search. Pick up where you left off across sessions.",
              },
              {
                icon: Lock,
                title: "Enterprise Ready",
                description: "SSO integration, audit logs, and team collaboration features for enterprise deployments.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={cn(
                  "group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:shadow-primary/5",
                  visibleSections.has("features") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                )}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" ref={setRef("use-cases")} className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={cn(
              "text-center mb-16 transition-all duration-700",
              visibleSections.has("use-cases") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for Real-World Challenges</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From onboarding to debugging, RAGly handles the hardest code comprehension tasks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((useCase, i) => (
              <div
                key={i}
                className={cn(
                  "p-6 rounded-2xl bg-card border border-border transition-all duration-700 hover:border-primary/30",
                  visibleSections.has("use-cases") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                )}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <useCase.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{useCase.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{useCase.description}</p>
                    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 text-xs font-mono">
                      <MessageSquare className="h-3 w-3 text-primary" />
                      {useCase.example}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" ref={setRef("architecture")} className="py-32 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div
            className={cn(
              "text-center mb-16 transition-all duration-700",
              visibleSections.has("architecture") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">System Architecture</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built with a modular, extensible architecture that scales from side projects to enterprise codebases.
            </p>
          </div>

          {/* Architecture Diagram */}
          <div
            className={cn(
              "relative p-8 rounded-3xl bg-card border border-border transition-all duration-700",
              visibleSections.has("architecture") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Ingestion Pipeline */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <div className="h-8 w-8 rounded-lg bg-chart-1/20 flex items-center justify-center">
                    <Code2 className="h-4 w-4 text-chart-1" />
                  </div>
                  <h3 className="font-semibold">Ingestion Pipeline</h3>
                </div>
                {["File System Watcher", "Multi-Language Parser", "AST Chunking Engine", "Embedding Generator"].map(
                  (item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="h-2 w-2 rounded-full bg-chart-1" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ),
                )}
              </div>

              {/* Vector Store */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <div className="h-8 w-8 rounded-lg bg-chart-2/20 flex items-center justify-center">
                    <Database className="h-4 w-4 text-chart-2" />
                  </div>
                  <h3 className="font-semibold">Vector Database</h3>
                </div>
                {["ChromaDB Storage", "Semantic Index", "Metadata Store", "Query Optimizer"].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="h-2 w-2 rounded-full bg-chart-2" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              {/* Query Engine */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <div className="h-8 w-8 rounded-lg bg-chart-3/20 flex items-center justify-center">
                    <Brain className="h-4 w-4 text-chart-3" />
                  </div>
                  <h3 className="font-semibold">Query Engine</h3>
                </div>
                {["Semantic Search", "Context Ranking", "LLM Generation", "Citation Extraction"].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="h-2 w-2 rounded-full bg-chart-3" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="tech-stack" ref={setRef("tech-stack")} className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className={cn(
              "transition-all duration-700",
              visibleSections.has("tech-stack") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Built With Modern Technology</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Leveraging the best tools in the AI and developer tooling ecosystem.
            </p>
          </div>

          <div
            className={cn(
              "flex flex-wrap justify-center gap-3 transition-all duration-700 delay-200",
              visibleSections.has("tech-stack") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            {[
              "Python 3.11+",
              "LangChain",
              "ChromaDB",
              "OpenAI API",
              "Tree-sitter",
              "FastAPI",
              "Sentence Transformers",
              "Watchdog",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Next.js",
            ].map((tech, i) => (
              <div
                key={i}
                className="px-5 py-2.5 rounded-full bg-card border border-border text-sm font-medium hover:border-primary/30 transition-colors"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" ref={setRef("testimonials")} className="py-32 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div
            className={cn(
              "text-center mb-16 transition-all duration-700",
              visibleSections.has("testimonials") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Loved by Developers</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Teams around the world are shipping faster with RAGly.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className={cn(
                  "p-6 rounded-2xl bg-card border border-border transition-all duration-700",
                  visibleSections.has("testimonials") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                )}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <Quote className="h-8 w-8 text-primary/20 mb-4" />
                <p className="text-sm text-foreground/90 leading-relaxed mb-6">{testimonial.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {testimonial.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{testimonial.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" ref={setRef("faq")} className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <div
            className={cn(
              "text-center mb-16 transition-all duration-700",
              visibleSections.has("faq") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">Everything you need to know about RAGly.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-2xl bg-card border border-border overflow-hidden transition-all duration-700",
                  visibleSections.has("faq") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                )}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <span className="text-sm font-semibold pr-4">{faq.q}</span>
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 text-muted-foreground shrink-0 transition-transform",
                      expandedFaq === i && "rotate-90",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    expandedFaq === i ? "max-h-96" : "max-h-0",
                  )}
                >
                  <p className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" ref={setRef("pricing")} className="py-32 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div
            className={cn(
              "text-center mb-16 transition-all duration-700",
              visibleSections.has("pricing") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Simple, Transparent Pricing</h2>
            <p className="text-lg text-muted-foreground">Start free, scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Open Source",
                price: "Free",
                description: "Perfect for individual developers and small projects.",
                features: ["Unlimited local queries", "5 repositories", "Community support", "Basic analytics"],
                cta: "Get Started",
                highlighted: false,
              },
              {
                name: "Pro",
                price: "$29",
                period: "/month",
                description: "For professional developers and growing teams.",
                features: [
                  "Everything in Free",
                  "Unlimited repositories",
                  "Cloud sync & backup",
                  "Priority support",
                  "Team collaboration",
                  "Advanced analytics",
                ],
                cta: "Start Free Trial",
                highlighted: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                description: "For organizations with advanced security and compliance needs.",
                features: [
                  "Everything in Pro",
                  "SSO/SAML",
                  "Audit logs",
                  "Dedicated support",
                  "Custom integrations",
                  "SLA guarantee",
                ],
                cta: "Contact Sales",
                highlighted: false,
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={cn(
                  "p-6 rounded-2xl border transition-all duration-700",
                  plan.highlighted ? "bg-primary/5 border-primary/30 ring-1 ring-primary/20" : "bg-card border-border",
                  visibleSections.has("pricing") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                )}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-success shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button onClick={onGetStarted} className="w-full" variant={plan.highlighted ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" ref={setRef("cta")} className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className={cn(
              "transition-all duration-700",
              visibleSections.has("cta") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            <RaglyLogo size="xl" className="mx-auto mb-8" animated />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Understand Your Code?</h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Stop wasting time searching through files. Start asking questions and get accurate answers backed by real
              source code.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={onGetStarted} size="lg" className="gap-2 h-14 px-10 text-lg">
                Get Started Now <ArrowRight className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="gap-2 h-14 px-10 text-lg bg-transparent">
                <BookOpen className="h-5 w-5" /> Read Documentation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <RaglyLogo size="md" />
                <span className="text-lg font-semibold">RAGly</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                AI-Powered Codebase Comprehension System. Understand your code, instantly.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Changelog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Roadmap
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Community
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">2024 RAGly. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
