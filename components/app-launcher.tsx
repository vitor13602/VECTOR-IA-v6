"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ExternalLink, Terminal, Globe, FileText, Calculator, MessageCircle, Play, Search } from "lucide-react"

interface App {
  id: string
  name: string
  description: string
  icon: React.ComponentType<any>
  command: string
  url?: string
  protocol?: string
  category: "dev" | "system" | "web" | "productivity"
}

const apps: App[] = [
  {
    id: "youtube",
    name: "YouTube",
    description: "Plataforma de vídeos",
    icon: Play,
    command: "youtube",
    url: "https://youtube.com",
    category: "web",
  },
  {
    id: "discord",
    name: "Discord",
    description: "Chat e comunicação",
    icon: MessageCircle,
    command: "discord",
    url: "https://discord.com",
    category: "web",
  },
  {
    id: "terminal",
    name: "Terminal",
    description: "Linha de comando",
    icon: Terminal,
    command: "cmd",
    category: "dev",
  },
  {
    id: "browser",
    name: "Navegador",
    description: "Abrir navegador",
    icon: Globe,
    command: "chrome",
    url: "https://google.com",
    category: "web",
  },
  {
    id: "notepad",
    name: "Bloco de Notas",
    description: "Editor de texto",
    icon: FileText,
    command: "notepad",
    category: "productivity",
  },
  {
    id: "calculator",
    name: "Calculadora",
    description: "Calculadora do sistema",
    icon: Calculator,
    command: "calc",
    category: "productivity",
  },
]

interface AppLauncherProps {
  onAppLaunch: (app: App) => void
}

export function AppLauncher({ onAppLaunch }: AppLauncherProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const filteredApps = apps.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || app.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const launchApp = async (app: App) => {
    try {
      if (app.protocol) {
        // Tenta abrir usando protocolo personalizado
        window.open(app.protocol, "_blank")
      } else if (app.url) {
        // Abre URL no navegador
        window.open(app.url, "_blank")
      } else {
        // Para aplicativos do sistema, mostra instrução
        console.log(`[v0] Tentando abrir aplicativo: ${app.command}`)

        // Simula abertura do aplicativo
        onAppLaunch(app)

        // Notifica o usuário
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification(`Abrindo ${app.name}`, {
            body: `Comando: ${app.command}`,
            icon: "/favicon.ico",
          })
        }
      }
    } catch (error) {
      console.error(`[v0] Erro ao abrir ${app.name}:`, error)
    }
  }

  const categories = [
    { id: "all", name: "Todos" },
    { id: "dev", name: "Desenvolvimento" },
    { id: "system", name: "Sistema" },
    { id: "web", name: "Web" },
    { id: "productivity", name: "Produtividade" },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ExternalLink className="h-5 w-5" />
          Lançador de Aplicativos
        </CardTitle>
        <CardDescription>Abra aplicativos e ferramentas rapidamente</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Pesquisar aplicativos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredApps.map((app) => (
            <Card key={app.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <app.icon className="h-5 w-5 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm truncate">{app.name}</h4>
                  <p className="text-xs text-muted-foreground truncate">{app.description}</p>
                </div>
              </div>
              <Button onClick={() => launchApp(app)} variant="outline" size="sm" className="w-full mt-3">
                <ExternalLink className="h-3 w-3 mr-2" />
                Abrir
              </Button>
            </Card>
          ))}
        </div>

        {filteredApps.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Nenhum aplicativo encontrado</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
