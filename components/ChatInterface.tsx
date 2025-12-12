'use client'

import { useState, useRef, useEffect } from 'react'
import { Message } from '@/app/page'
import { generateMockResponse, simulateDelay } from '@/lib/mockAI'

interface ChatInterfaceProps {
  messages: Message[]
  onNewMessage: (message: Message) => void
  onCrisisDetected: () => void
}

export default function ChatInterface({ messages, onNewMessage, onCrisisDetected }: ChatInterfaceProps) {
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    onNewMessage(userMessage)
    const currentInput = input.trim()
    setInput('')
    setIsLoading(true)

    // Simulate API delay for realism
    await simulateDelay(800 + Math.random() * 400)

    try {
      // Generate mock AI response
      const response = generateMockResponse([
        ...messages.map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: currentInput }
      ])
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.content,
        timestamp: new Date(),
      }

      onNewMessage(assistantMessage)

      // Check for crisis indicators
      if (response.isCrisis || response.requiresEscalation) {
        onCrisisDetected()
      }
    } catch (error) {
      console.error('Error generating response:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I\'m having trouble right now. Please know that you are not alone. If you\'re in immediate danger, please call 911 or your local emergency services. For support, you can reach the National Sexual Assault Hotline at 800-656-4673.',
        timestamp: new Date(),
      }
      onNewMessage(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const quickActions = [
    'I need immediate help',
    'I want to talk to someone',
    'I need information',
    'I need grounding techniques',
  ]

  const handleQuickAction = (action: string) => {
    setInput(action)
  }

  return (
    <div className="mt-2.5 bg-[#f3f4ff] rounded-2xl p-3 max-h-[440px] flex flex-col">
      {/* Chat Header */}
      <div className="flex items-center gap-2 pb-2 border-b border-slate-300/30 mb-2.5">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-300 via-cyan-400 to-gray-900 flex items-center justify-center text-white text-sm font-bold">
          AI
        </div>
        <div>
          <div className="text-xs font-semibold text-gray-900">crAIsis care Assistant</div>
          <div className="text-[11px] text-gray-500">Trauma-informed support</div>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto flex flex-col gap-2 text-sm mb-2 chat-card"
      >
        {messages.length === 0 && (
          <div className="text-sm text-gray-600 space-y-2">
            <div className="bg-white rounded-xl p-3 border-l-4 border-blue-500">
              <p className="font-semibold mb-1">Welcome. I'm here to listen.</p>
              <p className="text-xs text-gray-600">
                You can share as much or as little as you're comfortable with. 
                I'm here to help you find the support you need.
              </p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[90%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
              message.role === 'user'
                ? 'bg-blue-600 text-gray-50 self-end rounded-br-sm'
                : 'bg-white self-start rounded-bl-sm'
            }`}
          >
            {message.content}
          </div>
        ))}

        {isLoading && (
          <div className="bg-white self-start rounded-xl rounded-bl-sm px-3 py-2 max-w-[90%]">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      {messages.length === 0 && (
        <div className="flex flex-wrap gap-1.5 mt-1 mb-2">
          {quickActions.map((action) => (
            <button
              key={action}
              onClick={() => handleQuickAction(action)}
              className="rounded-full border border-slate-400/60 px-2.5 py-1.5 text-xs bg-white text-gray-900 hover:bg-blue-50 transition-colors"
            >
              {action}
            </button>
          ))}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="mt-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-white border border-slate-300/60 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Send
          </button>
        </div>
        <p className="text-[11px] text-gray-500 mt-1.5">
          Your conversation is private and not stored. This is a prototype for demonstration purposes.
        </p>
      </form>
    </div>
  )
}

