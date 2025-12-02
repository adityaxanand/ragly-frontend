"use client"

import { Database, FileCode, Clock, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { vectorStats } from "@/lib/mock-data"

export function VectorStoreView() {
  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-semibold">Vector Store</h2>
          <p className="text-muted-foreground">ChromaDB index statistics and management</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Chunks</CardDescription>
              <CardTitle className="text-3xl">{vectorStats.totalChunks.toLocaleString()}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Database className="h-4 w-4" />
                <span>Indexed embeddings</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Files Indexed</CardDescription>
              <CardTitle className="text-3xl">{vectorStats.totalFiles}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileCode className="h-4 w-4" />
                <span>Source files</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Avg. Chunks/File</CardDescription>
              <CardTitle className="text-3xl">{Math.round(vectorStats.totalChunks / vectorStats.totalFiles)}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4" />
                <span>Semantic density</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Language Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Language Distribution</CardTitle>
            <CardDescription>Breakdown of indexed code by language</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {vectorStats.languages.map((lang) => (
              <div key={lang.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-muted-foreground">
                    {lang.count.toLocaleString()} chunks ({lang.percentage}%)
                  </span>
                </div>
                <Progress value={lang.percentage} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Indexing */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Indexing Activity</CardTitle>
            <CardDescription>Latest files processed by the ingestion pipeline</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[200px]">
              <div className="space-y-3">
                {vectorStats.recentIndexing.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <FileCode className="h-4 w-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium font-mono">{item.file}</p>
                        <p className="text-xs text-muted-foreground">{item.chunks} chunks generated</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
