"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mic, MicOff, Volume2, Wifi, WifiOff } from "lucide-react"
import type { SpeechRecognition } from "web-speech-api"

interface VoiceCommandProps {
  onCommand: (command: string, type: "voice" | "text") => void
  isOnline: boolean
}

export function VoiceCommand({ onCommand, isOnline }: VoiceCommandProps) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [isSupported, setIsSupported] = useState(false)
  const recognitionRef = useRef<SpeechRecognition | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      if (SpeechRecognition) {
        setIsSupported(true)
        recognitionRef.current = new SpeechRecognition()

        const recognition = recognitionRef.current
        recognition.continuous = true
        recognition.interimResults = true
        recognition.lang = "pt-BR"

        recognition.onresult = (event) => {
          let finalTranscript = ""
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript
            }
          }

          if (finalTranscript) {
            setTranscript(finalTranscript)
            onCommand(finalTranscript, "voice")
          }
        }

        recognition.onerror = (event) => {
          console.error("Speech recognition error:", event.error)
          setIsListening(false)
        }

        recognition.onend = () => {
          setIsListening(false)
        }
      }
    }
  }, [onCommand])

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true)
      setTranscript("")
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "pt-BR"
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Volume2 className="h-5 w-5" />
              Comandos de Voz
            </CardTitle>
            <CardDescription>Use comandos de voz ou digite para controlar o VECTOR</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={isOnline ? "default" : "destructive"} className="flex items-center gap-1">
              {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
              {isOnline ? "Online" : "Offline"}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isSupported ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Button
                onClick={isListening ? stopListening : startListening}
                variant={isListening ? "destructive" : "default"}
                size="sm"
              >
                {isListening ? (
                  <>
                    <MicOff className="h-4 w-4 mr-2" />
                    Parar Escuta
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4 mr-2" />
                    Iniciar Escuta
                  </>
                )}
              </Button>
              <Button onClick={() => speak("VECTOR pronto para comandos")} variant="outline" size="sm">
                <Volume2 className="h-4 w-4 mr-2" />
                Testar Voz
              </Button>
            </div>

            {transcript && (
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium">Último comando:</p>
                <p className="text-sm text-muted-foreground">{transcript}</p>
              </div>
            )}

            <div className="space-y-2">
              <p className="text-sm font-medium">Comandos disponíveis:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                <Badge variant="outline">"abrir youtube"</Badge>
                <Badge variant="outline">"formatar código"</Badge>
                <Badge variant="outline">"pesquisar react"</Badge>
                <Badge variant="outline">"executar automação"</Badge>
                <Badge variant="outline">"abrir discord"</Badge>
                <Badge variant="outline">"modo escuro"</Badge>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground">Comandos de voz não suportados neste navegador</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
