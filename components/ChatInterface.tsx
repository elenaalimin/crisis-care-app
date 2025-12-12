'use client'

import { useState, useRef, useEffect } from 'react'
import { Message } from '@/app/page'
import { generateMockResponse, simulateDelay } from '@/lib/mockAI'

interface ChatInterfaceProps {
  messages: Message[]
  onNewMessage: (message: Message) => void
  onCrisisDetected: () => void
  isLiveChat?: boolean
}

export default function ChatInterface({ messages, onNewMessage, onCrisisDetected, isLiveChat = false }: ChatInterfaceProps) {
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

    // In live chat mode, don't auto-generate responses (advocate will respond)
    // For demo purposes, we'll simulate advocate responses
    if (isLiveChat) {
      // Simulate longer delay for human advocate (2-4 seconds)
      await simulateDelay(2000 + Math.random() * 2000)
      
      // Generate human-like advocate response
      const advocateResponses = [
        "I hear you, and I want you to know that what you're sharing matters. Can you tell me more about how you're feeling right now?",
        "Thank you for trusting me with this. You're in a safe space here. What would be most helpful for you right now?",
        "I'm here with you. Take your time - there's no rush. What would you like to talk about?",
        "I understand this is difficult. You're showing a lot of strength by reaching out. How can I best support you?",
      ]
      
      const randomResponse = advocateResponses[Math.floor(Math.random() * advocateResponses.length)]
      
      const advocateMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'advocate',
        content: randomResponse,
        timestamp: new Date(),
      }
      
      onNewMessage(advocateMessage)
    } else {
      // Regular AI chat mode
      await simulateDelay(800 + Math.random() * 400)

      try {
        // Generate mock AI response (filter out advocate messages for AI processing)
        const aiMessages = messages
          .filter(m => m.role !== 'advocate')
          .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }))
        const response = generateMockResponse([
          ...aiMessages,
          { role: 'user' as const, content: currentInput }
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
      }
    }
    
    setIsLoading(false)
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
    <div className="bg-[#f3f4ff] rounded-2xl p-3 max-h-[600px] flex flex-col overflow-hidden shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
      {/* Chat Header */}
      <div className="flex items-center gap-2 pb-2 border-b border-slate-300/30 mb-2.5">
        {isLiveChat ? (
          <>
            <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-900 flex items-center gap-1.5">
                Live Advocate
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              </div>
              <div className="text-[11px] text-gray-500">Connected • Confidential support</div>
            </div>
          </>
        ) : (
          <>
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-300 via-cyan-400 to-gray-900 flex items-center justify-center text-white text-sm font-bold">
              AI
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-900 flex items-center gap-1.5">
                crAIsis care Assistant
                <span className="text-[10px] font-normal text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">Automated Assistant</span>
              </div>
              <div className="text-[11px] text-gray-500">Trauma-informed support</div>
            </div>
          </>
        )}
      </div>

      {/* Messages */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto flex flex-col gap-2.5 text-sm mb-2 chat-card min-h-0"
      >
        {messages.length === 0 && (
          <div className="text-sm space-y-2">
            <div className="bg-white rounded-xl rounded-bl-sm p-4 border-l-4 border-blue-500 max-w-[85%] self-start">
              <p className="font-semibold mb-1.5 text-gray-900 leading-relaxed">Welcome. I'm here to listen.</p>
              <p className="text-xs text-gray-600 leading-relaxed break-words">
                You can share as much or as little as you're comfortable with. 
                I'm here to help you find the support you need.
              </p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[85%] px-4 py-2.5 rounded-xl text-sm leading-relaxed ${
              message.role === 'user'
                ? 'bg-blue-600 text-gray-50 self-end rounded-br-sm'
                : message.role === 'advocate'
                ? 'bg-green-50 border border-green-200 text-gray-900 self-start rounded-bl-sm'
                : 'bg-white text-gray-900 self-start rounded-bl-sm'
            }`}
          >
            <p className="whitespace-pre-wrap break-words m-0">{message.content}</p>
          </div>
        ))}

        {isLoading && (
          <div className="bg-white self-start rounded-xl rounded-bl-sm px-4 py-3 max-w-[85%]">
            <div className="flex gap-1.5 items-center">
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
          Your conversation is completely private and anonymous. Nothing is stored or shared.
        </p>
      </form>
    </div>
  )
}

