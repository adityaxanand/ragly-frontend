"use client"

import { CheckCircle2, Circle, Loader2, AlertCircle, RefreshCw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { pipelineStages } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function PipelineView() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-success" />
      case "running":
        return <Loader2 className="h-5 w-5 text-primary animate-spin" />
      case "error":
        return <AlertCircle className="h-5 w-5 text-destructive" />
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge variant="secondary" className="bg-success/10 text-success">
            Completed
          </Badge>
        )
      case "running":
        return (
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            Running
          </Badge>
        )
      case "error":
        return (
          <Badge variant="secondary" className="bg-destructive/10 text-destructive">
            Error
          </Badge>
        )
      default:
        return <Badge variant="secondary">Pending</Badge>
    }
  }

  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Pipeline Status</h2>
            <p className="text-muted-foreground">Monitor the RAG ingestion and indexing pipeline</p>
          </div>
          <Button className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Re-index Repository
          </Button>
        </div>

        {/* Pipeline Stages */}
        <Card>
          <CardHeader>
            <CardTitle>Ingestion Pipeline</CardTitle>
            <CardDescription>Current status of all processing stages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pipelineStages.map((stage, index) => (
                <div key={stage.id} className="relative">
                  {/* Connector Line */}
                  {index < pipelineStages.length - 1 && (
                    <div
                      className={cn(
                        "absolute left-[22px] top-[44px] w-0.5 h-8",
                        stage.status === "completed" ? "bg-success" : "bg-border",
                      )}
                    />
                  )}

                  <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className="mt-0.5">{getStatusIcon(stage.status)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium">{stage.name}</h3>
                        {getStatusBadge(stage.status)}
                      </div>
                      <p className="text-sm text-muted-foreground">{stage.details}</p>
                      {stage.duration && (
                        <p className="text-xs text-muted-foreground mt-1">Duration: {stage.duration}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>Pipeline Configuration</CardTitle>
            <CardDescription>Current settings for the ingestion process</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">Embedding Model</p>
                <p className="font-medium">all-MiniLM-L6-v2</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">Chunk Size</p>
                <p className="font-medium">512 tokens</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">Chunk Overlap</p>
                <p className="font-medium">50 tokens</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">Vector Dimension</p>
                <p className="font-medium">384</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
