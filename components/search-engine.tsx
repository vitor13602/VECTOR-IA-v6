"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Globe, Code, BookOpen, Video, ImageIcon, Loader2 } from "lucide-react"

interface SearchResult {
  id: string
  title: string
  description: string
  url: string
  type: "web" | "docs" | "code" | "video" | "image"
}

interface SearchEngineProps {
  isOnline: boolean
}

export function SearchEngine({ isOnline }: SearchEngineProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [activeTab, setActiveTab] = useState("web")

  const offlineResults: SearchResult[] = [
    {
      id: "1",
      title: "React Documentation - Hooks",
      description: "Learn about React Hooks and how to use them in your applications.",
      url: "/docs/react-hooks",
      type: "docs",
    },
    {
      id: "2",
      title: "JavaScript Array Methods",
      description: "Complete guide to JavaScript array methods like map, filter, reduce.",
      url: "/docs/js-arrays",
      type: "code",
    },
    {
      id: "3",
      title: "CSS Flexbox Guide",
      description: "Master CSS Flexbox layout with practical examples.",
      url: "/docs/css-flexbox",
      type: "docs",
    },
    {
      id: "4",
      title: "Python Functions Tutorial",
      description: "Learn how to create and use functions in Python programming.",
      url: "/docs/python-functions",
      type: "code",
    },
  ]

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return

    setIsSearching(true)

    try {
      if (isOnline) {
        await new Promise((resolve) => setTimeout(resolve, 1500))

        const mockOnlineResults: SearchResult[] = [
          {
            id: "1",
            title: `${searchQuery} - Stack Overflow`,
            description: `Find answers and solutions for ${searchQuery} on Stack Overflow.`,
            url: `https://stackoverflow.com/search?q=${encodeURIComponent(searchQuery)}`,
            type: "web",
          },
          {
            id: "2",
            title: `${searchQuery} - MDN Web Docs`,
            description: `Official documentation and guides for ${searchQuery}.`,
            url: `https://developer.mozilla.org/search?q=${encodeURIComponent(searchQuery)}`,
            type: "docs",
          },
          {
            id: "3",
            title: `${searchQuery} - GitHub`,
            description: `Code repositories and examples for ${searchQuery}.`,
            url: `https://github.com/search?q=${encodeURIComponent(searchQuery)}`,
            type: "code",
          },
          {
            id: "4",
            title: `${searchQuery} - YouTube Tutorials`,
            description: `Video tutorials and courses about ${searchQuery}.`,
            url: `https://youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`,
            type: "video",
          },
        ]

        setResults(mockOnlineResults)
      } else {
        const filteredResults = offlineResults.filter(
          (result) =>
            result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            result.description.toLowerCase().includes(searchQuery.toLowerCase()),
        )
        setResults(filteredResults)
      }
    } catch (error) {
      console.error("[v0] Erro na pesquisa:", error)
      setResults([])
    } finally {
      setIsSearching(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    performSearch(query)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "docs":
        return BookOpen
      case "code":
        return Code
      case "video":
        return Video
      case "image":
        return ImageIcon
      default:
        return Globe
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "docs":
        return "bg-blue-500/10 text-blue-500"
      case "code":
        return "bg-green-500/10 text-green-500"
      case "video":
        return "bg-red-500/10 text-red-500"
      case "image":
        return "bg-purple-500/10 text-purple-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  const filteredResults = results.filter((result) => activeTab === "all" || result.type === activeTab)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5" />
          Motor de Pesquisa Inteligente
        </CardTitle>
        <CardDescription>
          Pesquise documentação, código e tutoriais {isOnline ? "online e offline" : "offline"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSearch} className="flex gap-2">
          <Input
            placeholder="Digite sua pesquisa..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" disabled={isSearching || !query.trim()}>
            {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          </Button>
        </form>

        {!isOnline && (
          <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              Modo offline ativo. Pesquisando apenas em documentação local.
            </p>
          </div>
        )}

        {results.length > 0 && (
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="web">Web</TabsTrigger>
              <TabsTrigger value="docs">Docs</TabsTrigger>
              <TabsTrigger value="code">Código</TabsTrigger>
              <TabsTrigger value="video">Vídeo</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-3 mt-4">
              {filteredResults.map((result) => {
                const IconComponent = getTypeIcon(result.type)
                return (
                  <Card key={result.id} className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${getTypeColor(result.type)}`}>
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm mb-1 truncate">{result.title}</h4>
                        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{result.description}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {result.type}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(result.url, "_blank")}
                            className="h-6 px-2 text-xs"
                          >
                            <IconComponent className="h-3 w-3 mr-1" />
                            Abrir
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </TabsContent>
          </Tabs>
        )}

        {results.length === 0 && query && !isSearching && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Nenhum resultado encontrado para "{query}"</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
