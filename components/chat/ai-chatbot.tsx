"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@/lib/chat-context"
import { useCart } from "@/lib/cart-context"
import { products } from "@/lib/data"
import { MessageCircle, Send, X, Minimize2, Maximize2, Trash2 } from "lucide-react"

export function AIChatbot() {
  const { messages, isLoading, sendMessage, clearChat } = useChat()
  const { addToCart } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userInput = input
    setInput("")

    await sendMessage(userInput)

    const lowerInput = userInput.toLowerCase()
    products.forEach((product) => {
      if (lowerInput.includes(product.name.toLowerCase())) {
        setTimeout(() => {
          addToCart(product.id, 1)
        }, 500)
      }
    })
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-full px-6 py-3 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 animate-pulse"
        >
          <MessageCircle size={20} />
          <span className="font-semibold">Ask Essence</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`absolute bottom-0 right-0 w-96 bg-gradient-to-b from-white via-teal-50 to-white rounded-2xl shadow-2xl flex flex-col transition-all duration-300 ${
            isMinimized ? "h-16" : "h-[600px]"
          }`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-6 py-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle size={20} />
              <div>
                <h3 className="font-semibold">Essence Fragrance AI</h3>
                <p className="text-xs opacity-90">Powered by Gemini</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="hover:bg-teal-400 p-1 rounded transition-colors"
              >
                {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
              </button>
              <button onClick={() => setIsOpen(false)} className="hover:bg-teal-400 p-1 rounded transition-colors">
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
                  >
                    <div
                      className={`max-w-xs px-4 py-3 rounded-2xl ${
                        message.role === "user"
                          ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-br-none"
                          : "bg-gradient-to-r from-teal-50 to-teal-100 text-gray-800 border border-teal-200 rounded-bl-none"
                      } shadow-md`}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200 px-4 py-3 rounded-2xl rounded-bl-none">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" />
                        <div
                          className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <div
                          className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-teal-100 p-4 bg-white rounded-b-2xl">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Ask about fragrances..."
                    className="flex-1 px-4 py-2 border border-teal-200 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-teal-50 text-gray-800 placeholder-gray-500"
                    disabled={isLoading}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={isLoading || !input.trim()}
                    className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 disabled:opacity-50 text-white rounded-full p-2 transition-all duration-300 hover:scale-110"
                  >
                    <Send size={18} />
                  </button>
                  <button
                    onClick={clearChat}
                    className="bg-gradient-to-r from-gray-300 to-gray-400 hover:from-gray-400 hover:to-gray-500 text-gray-700 rounded-full p-2 transition-all duration-300"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
