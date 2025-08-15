"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { VoiceCommand } from "@/components/voice-command"
import { AppLauncher } from "@/components/app-launcher"
import { SearchEngine } from "@/components/search-engine"
import {
  Code2,
  Zap,
  Database,
  Globe,
  Cpu,
  Play,
  Settings,
  FileCode,
  Palette,
  Coffee,
  Layers,
  Activity,
  Moon,
  Sun,
  Wifi,
  WifiOff,
  Mic,
} from "lucide-react"
import { useTheme } from "next-themes"

export default function DevAutomationPlatform() {
  const [activeAutomation, setActiveAutomation] = useState<string | null>(null)
  const [codeInput, setCodeInput] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("javascript")
  const [isOnline, setIsOnline] = useState(true)
  const [lastCommand, setLastCommand] = useState("")
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    // Verificar status inicial
    setIsOnline(navigator.onLine)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
  }, [])

  const automations = [
    {
      id: "code-formatter",
      title: "Formatador de Código",
      description: "Formata automaticamente seu código em múltiplas linguagens",
      icon: Code2,
      languages: ["HTML", "CSS", "JavaScript", "Python", "Java"],
      status: "active",
    },
    {
      id: "api-tester",
      title: "Testador de APIs",
      description: "Testa e valida endpoints de API automaticamente",
      icon: Globe,
      languages: ["REST", "GraphQL", "WebSocket"],
      status: "active",
    },
    {
      id: "code-generator",
      title: "Gerador de Código",
      description: "Gera snippets e templates baseados em padrões",
      icon: FileCode,
      languages: ["React", "Vue", "Angular", "Spring", "Django"],
      status: "active",
    },
    {
      id: "performance-analyzer",
      title: "Analisador de Performance",
      description: "Analisa e otimiza a performance do seu código",
      icon: Activity,
      languages: ["JavaScript", "Python", "Java", "CSS"],
      status: "beta",
    },
  ]

  const stats = [
    { label: "Automações Ativas", value: "12", icon: Zap },
    { label: "APIs Integradas", value: "8", icon: Database },
    { label: "Linhas Processadas", value: "45.2K", icon: Code2 },
    { label: "Tempo Economizado", value: "127h", icon: Coffee },
  ]

  const handleCommand = async (command: string, type: "voice" | "text") => {
    setLastCommand(`${type}: ${command}`)
    const lowerCommand = command.toLowerCase()

    console.log(`[v0] Processando comando ${type}: ${command}`)

    // Comandos de aplicativos
    if (lowerCommand.includes("abrir vscode") || lowerCommand.includes("open vscode")) {
      window.open("vscode://", "_blank")
      speak("Abrindo Visual Studio Code")
    } else if (lowerCommand.includes("abrir terminal") || lowerCommand.includes("open terminal")) {
      speak("Comando para abrir terminal executado")
    } else if (lowerCommand.includes("formatar código") || lowerCommand.includes("format code")) {
      await runAutomation("code-formatter")
      speak("Formatando código")
    } else if (lowerCommand.includes("modo escuro") || lowerCommand.includes("dark mode")) {
      setTheme("dark")
      speak("Modo escuro ativado")
    } else if (lowerCommand.includes("modo claro") || lowerCommand.includes("light mode")) {
      setTheme("light")
      speak("Modo claro ativado")
    } else if (lowerCommand.includes("pesquisar") || lowerCommand.includes("search")) {
      const searchTerm = command.replace(/pesquisar|search/gi, "").trim()
      if (searchTerm) {
        speak(`Pesquisando por ${searchTerm}`)
      }
    } else {
      speak("Comando não reconhecido")
    }
  }

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "pt-BR"
      speechSynthesis.speak(utterance)
    }
  }

  const handleAppLaunch = (app: any) => {
    console.log(`[v0] Lançando aplicativo: ${app.name}`)
    speak(`Abrindo ${app.name}`)
  }

  const runAutomation = async (automationId: string) => {
    setActiveAutomation(automationId)
    // Simula processamento
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setActiveAutomation(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Cpu className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold font-montserrat text-foreground">VECTOR</h1>
                <p className="text-sm text-muted-foreground">Plataforma Avançada de Automação</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={isOnline ? "default" : "destructive"} className="flex items-center gap-1">
                {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                {isOnline ? "Online" : "Offline"}
              </Badge>
              <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <stat.icon className="h-8 w-8 text-accent" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {lastCommand && (
          <Card className="mb-6 bg-accent/5 border-accent/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Mic className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">Último comando:</span>
                <span className="text-sm text-muted-foreground">{lastCommand}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Content */}
        <Tabs defaultValue="automations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-muted">
            <TabsTrigger value="automations">Automações</TabsTrigger>
            <TabsTrigger value="voice">Comandos</TabsTrigger>
            <TabsTrigger value="apps">Aplicativos</TabsTrigger>
            <TabsTrigger value="search">Pesquisa</TabsTrigger>
            <TabsTrigger value="code-tools">Ferramentas</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="voice" className="space-y-6">
            <VoiceCommand onCommand={handleCommand} isOnline={isOnline} />
          </TabsContent>

          <TabsContent value="apps" className="space-y-6">
            <AppLauncher onAppLaunch={handleAppLaunch} />
          </TabsContent>

          <TabsContent value="search" className="space-y-6">
            <SearchEngine isOnline={isOnline} />
          </TabsContent>

          {/* Automations Tab */}
          <TabsContent value="automations" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {automations.map((automation) => (
                <Card key={automation.id} className="bg-card border-border hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-accent/10 rounded-lg">
                          <automation.icon className="h-5 w-5 text-accent" />
                        </div>
                        <div>
                          <CardTitle className="text-lg font-montserrat">{automation.title}</CardTitle>
                          <CardDescription>{automation.description}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={automation.status === "active" ? "default" : "secondary"}>
                        {automation.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {automation.languages.map((lang) => (
                          <Badge key={lang} variant="outline" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                      <Button
                        onClick={() => runAutomation(automation.id)}
                        disabled={activeAutomation === automation.id}
                        className="w-full"
                      >
                        {activeAutomation === automation.id ? (
                          <>
                            <Layers className="h-4 w-4 mr-2 animate-spin" />
                            Processando...
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4 mr-2" />
                            Executar Automação
                          </>
                        )}
                      </Button>
                      {activeAutomation === automation.id && <Progress value={75} className="w-full" />}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Code Tools Tab */}
          <TabsContent value="code-tools" className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="font-montserrat">Ferramentas de Código</CardTitle>
                <CardDescription>Processe e otimize seu código com nossas ferramentas avançadas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Linguagem</label>
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                        <SelectItem value="python">Python</SelectItem>
                        <SelectItem value="java">Java</SelectItem>
                        <SelectItem value="html">HTML</SelectItem>
                        <SelectItem value="css">CSS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Ação</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma ação" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="format">Formatar Código</SelectItem>
                        <SelectItem value="minify">Minificar</SelectItem>
                        <SelectItem value="analyze">Analisar</SelectItem>
                        <SelectItem value="optimize">Otimizar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Código</label>
                  <Textarea
                    placeholder="Cole seu código aqui..."
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    className="min-h-[200px] font-mono"
                  />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <Play className="h-4 w-4 mr-2" />
                    Processar Código
                  </Button>
                  <Button variant="outline">
                    <Palette className="h-4 w-4 mr-2" />
                    Formatar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="font-montserrat">Analytics de Desenvolvimento</CardTitle>
                <CardDescription>Acompanhe suas métricas de produtividade e automação</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Linguagens Mais Usadas</h4>
                    {[
                      { lang: "JavaScript", percentage: 45 },
                      { lang: "Python", percentage: 30 },
                      { lang: "Java", percentage: 15 },
                      { lang: "CSS", percentage: 10 },
                    ].map((item) => (
                      <div key={item.lang} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{item.lang}</span>
                          <span>{item.percentage}%</span>
                        </div>
                        <Progress value={item.percentage} />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Automações por Categoria</h4>
                    <div className="space-y-3">
                      {[
                        { category: "Formatação de Código", count: 156 },
                        { category: "Testes de API", count: 89 },
                        { category: "Geração de Código", count: 67 },
                        { category: "Análise de Performance", count: 34 },
                      ].map((item) => (
                        <div key={item.category} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                          <span className="text-sm">{item.category}</span>
                          <Badge variant="secondary">{item.count}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
