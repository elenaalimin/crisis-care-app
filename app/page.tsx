'use client'

import { useState, useRef } from 'react'
import ChatInterface from '@/components/ChatInterface'
import HeroCard from '@/components/HeroCard'
import SideCard from '@/components/SideCard'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [showCrisisResources, setShowCrisisResources] = useState(false)
  const chatRef = useRef<HTMLDivElement>(null)

  const handleNewMessage = (message: Message) => {
    setMessages((prev) => [...prev, message])
  }

  const handleCrisisDetected = () => {
    setShowCrisisResources(true)
  }

  const handleStartConversation = () => {
    chatRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // Small delay to ensure smooth scroll
    setTimeout(() => {
      chatRef.current?.querySelector('input')?.focus()
    }, 500)
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6">
        {/* Left side: Hero + Chat */}
        <div className="flex flex-col gap-2.5">
          <HeroCard onStartConversation={handleStartConversation} />
          <div ref={chatRef}>
            <ChatInterface
              messages={messages}
              onNewMessage={handleNewMessage}
              onCrisisDetected={handleCrisisDetected}
            />
          </div>
        </div>

        {/* Right side: Support Options */}
        <SideCard showCrisisResources={showCrisisResources} />
      </div>
    </main>
  )
}

