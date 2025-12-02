"use client"

import { useState } from "react"
import { Search, ChevronRight, BookOpen, MessageSquare, Zap, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const helpTopics = [
  {
    icon: MessageSquare,
    title: "Getting Started",
    description: "Learn the basics of using RAGly",
    articles: [
      {
        title: "What is RAGly?",
        content:
          "RAGly is an AI-powered codebase assistant that uses Retrieval-Augmented Generation to help you understand your code. It indexes your repository and provides accurate, grounded answers with source citations.",
      },
      {
        title: "Connecting a Repository",
        content:
          "Click the repository selector in the header and choose 'Connect Repository'. You can connect GitHub, GitLab, or local repositories. RAGly will automatically index your code.",
      },
      {
        title: "Asking Questions",
        content:
          "Type your question in natural language in the chat input. RAGly will search through your indexed code and provide answers with links to relevant source files.",
      },
    ],
  },
  {
    icon: Zap,
    title: "Features",
    description: "Explore RAGly's capabilities",
    articles: [
      {
        title: "Semantic Search",
        content:
          "RAGly uses semantic understanding to find relevant code, not just keyword matching. This means you can ask questions in natural language and get accurate results.",
      },
      {
        title: "Source Citations",
        content:
          "Every answer includes clickable citations showing exactly where the information came from. Click on a citation to view the source file and line numbers.",
      },
      {
        title: "Multi-Repository Support",
        content:
          "You can connect multiple repositories and switch between them seamlessly. Each repository maintains its own index.",
      },
    ],
  },
  {
    icon: BookOpen,
    title: "Best Practices",
    description: "Get the most out of RAGly",
    articles: [
      {
        title: "Writing Effective Queries",
        content:
          "Be specific about what you want to know. Instead of 'how does auth work', try 'how does the JWT token validation work in the auth middleware'.",
      },
      {
        title: "Using Context",
        content:
          "RAGly remembers the conversation context. You can ask follow-up questions like 'show me more details' or 'what about error handling'.",
      },
      {
        title: "Exploring Code Structure",
        content:
          "Use the File Explorer to browse your indexed files. This helps you understand the project structure and find relevant areas to query about.",
      },
    ],
  },
  {
    icon: Shield,
    title: "Privacy & Security",
    description: "How we protect your code",
    articles: [
      {
        title: "Local Processing",
        content:
          "Your code is processed locally. Only query embeddings are sent to the AI provider, never your actual source code.",
      },
      {
        title: "Data Storage",
        content: "The vector database is stored locally on your machine. You have full control over your indexed data.",
      },
      {
        title: "API Key Security",
        content: "API keys are stored securely and never logged or transmitted except to the specified API endpoints.",
      },
    ],
  },
]

export function HelpView() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTopic, setSelectedTopic] = useState<(typeof helpTopics)[0] | null>(null)

  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Help Center</h2>
          <p className="text-muted-foreground mb-6">Find answers and learn how to use RAGly effectively</p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search help articles..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {selectedTopic ? (
          /* Topic Detail */
          <div className="space-y-4">
            <button onClick={() => setSelectedTopic(null)} className="text-sm text-primary hover:underline">
              Back to all topics
            </button>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <selectedTopic.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{selectedTopic.title}</CardTitle>
                    <CardDescription>{selectedTopic.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {selectedTopic.articles.map((article, i) => (
                    <AccordionItem key={i} value={`item-${i}`}>
                      <AccordionTrigger>{article.title}</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-muted-foreground leading-relaxed">{article.content}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Topic List */
          <div className="grid md:grid-cols-2 gap-4">
            {helpTopics.map((topic) => (
              <Card
                key={topic.title}
                className="cursor-pointer hover:border-primary/30 transition-colors"
                onClick={() => setSelectedTopic(topic)}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <topic.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{topic.title}</h3>
                        <p className="text-sm text-muted-foreground">{topic.description}</p>
                        <p className="text-xs text-muted-foreground mt-2">{topic.articles.length} articles</p>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
