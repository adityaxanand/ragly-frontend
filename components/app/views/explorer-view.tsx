"use client"

import { useState } from "react"
import { ChevronRight, ChevronDown, Folder, FolderOpen, Search, FileCode } from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { fileTree, type FileNode } from "@/lib/mock-data"

interface FileTreeItemProps {
  node: FileNode
  level: number
  expandedFolders: Set<string>
  selectedFile: string | null
  onToggle: (id: string) => void
  onSelect: (id: string) => void
}

function FileTreeItem({ node, level, expandedFolders, selectedFile, onToggle, onSelect }: FileTreeItemProps) {
  const isExpanded = expandedFolders.has(node.id)
  const isSelected = selectedFile === node.id
  const isFolder = node.type === "folder"

  const getLanguageColor = (lang?: string) => {
    switch (lang) {
      case "python":
        return "text-chart-4"
      case "typescript":
        return "text-chart-1"
      case "markdown":
        return "text-chart-2"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div>
      <button
        className={cn(
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent transition-colors",
          isSelected && "bg-accent",
        )}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        onClick={() => (isFolder ? onToggle(node.id) : onSelect(node.id))}
      >
        {isFolder ? (
          <>
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
            {isExpanded ? <FolderOpen className="h-4 w-4 text-chart-4" /> : <Folder className="h-4 w-4 text-chart-4" />}
          </>
        ) : (
          <>
            <span className="w-4" />
            <FileCode className={cn("h-4 w-4", getLanguageColor(node.language))} />
          </>
        )}
        <span className="flex-1 truncate text-left">{node.name}</span>
        {node.lines && <span className="text-xs text-muted-foreground">{node.lines} lines</span>}
      </button>

      {isFolder &&
        isExpanded &&
        node.children?.map((child) => (
          <FileTreeItem
            key={child.id}
            node={child}
            level={level + 1}
            expandedFolders={expandedFolders}
            selectedFile={selectedFile}
            onToggle={onToggle}
            onSelect={onSelect}
          />
        ))}
    </div>
  )
}

export function ExplorerView() {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(["src"]))
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const toggleFolder = (id: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const countFiles = (nodes: FileNode[]): number => {
    return nodes.reduce((acc, node) => {
      if (node.type === "file") return acc + 1
      return acc + (node.children ? countFiles(node.children) : 0)
    }, 0)
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold">File Explorer</h2>
            <p className="text-sm text-muted-foreground">Browse indexed files in your repository</p>
          </div>
          <Badge variant="secondary">{countFiles(fileTree)} files</Badge>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search files..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* File Tree */}
      <ScrollArea className="flex-1 p-2">
        {fileTree.map((node) => (
          <FileTreeItem
            key={node.id}
            node={node}
            level={0}
            expandedFolders={expandedFolders}
            selectedFile={selectedFile}
            onToggle={toggleFolder}
            onSelect={setSelectedFile}
          />
        ))}
      </ScrollArea>

      {/* Selected File Info */}
      {selectedFile && (
        <div className="border-t border-border p-4 bg-muted/30">
          <p className="text-sm font-medium mb-1">Selected File</p>
          <p className="text-xs text-muted-foreground font-mono">{selectedFile}</p>
        </div>
      )}
    </div>
  )
}
