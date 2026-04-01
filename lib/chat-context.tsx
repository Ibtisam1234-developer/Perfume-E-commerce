"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

export interface ChatMessage {
  id: string
  role: "user" | "bot"
  content: string
  timestamp: Date
}

interface ChatContextType {
  messages: ChatMessage[]
  isLoading: boolean
  addMessage: (role: "user" | "bot", content: string) => void
  sendMessage: (userMessage: string) => Promise<void>
  clearChat: () => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      content:
        "Welcome! I'm your luxury fragrance assistant. I can help you explore our collection, answer questions about fragrances, and add items to your cart. What are you looking for today?",
      timestamp: new Date(),
    },
  ])
  const [isLoading, setIsLoading] = useState(false)

  const addMessage = (role: "user" | "bot", content: string) => {
    const newMessage: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      role,
      content,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const sendMessage = async (userMessage: string) => {
    addMessage("user", userMessage)
    setIsLoading(true)

    // Create a temporary bot message that will be updated with streaming text
    const botMessageId = Math.random().toString(36).substr(2, 9)
    const botMessage: ChatMessage = {
      id: botMessageId,
      role: "bot",
      content: "",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, botMessage])

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, conversationHistory: messages }),
      })

      if (!response.ok) throw new Error("Failed to get response")

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()

      if (!reader) throw new Error("No reader available")

      let accumulatedText = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split("\n")

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6)
            if (data === "[DONE]") continue

            try {
              const parsed = JSON.parse(data)
              if (parsed.text) {
                accumulatedText += parsed.text
                // Update the bot message with accumulated text
                setMessages((prev) =>
                  prev.map((msg) => (msg.id === botMessageId ? { ...msg, content: accumulatedText } : msg)),
                )
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    } catch (error) {
      // Remove the temporary message and add error message
      setMessages((prev) => prev.filter((msg) => msg.id !== botMessageId))
      addMessage("bot", "Sorry, I encountered an issue. Please try again.")
      console.error("[v0] Chat error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "bot",
        content:
          "Welcome! I'm your luxury fragrance assistant. I can help you explore our collection, answer questions about fragrances, and add items to your cart. What are you looking for today?",
        timestamp: new Date(),
      },
    ])
  }

  return (
    <ChatContext.Provider value={{ messages, isLoading, addMessage, sendMessage, clearChat }}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error("useChat must be used within ChatProvider")
  }
  return context
}
