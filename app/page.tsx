'use client'

import { useState, useRef } from 'react'
import LandingPage from '@/components/LandingPage'
import ChatInterface from '@/components/ChatInterface'
import SideCard from '@/components/SideCard'
import Logo from '@/components/Logo'

export interface Message {
  id: string
  role: 'user' | 'assistant' | 'advocate'
  content: string
  timestamp: Date
}

export default function Home() {
  const [showChat, setShowChat] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [showCrisisResources, setShowCrisisResources] = useState(false)
  const [isLiveChat, setIsLiveChat] = useState(false)
  const [showSupportOptions, setShowSupportOptions] = useState(false)
  const chatRef = useRef<HTMLDivElement>(null)

  const handleNewMessage = (message: Message) => {
    setMessages((prev) => [...prev, message])
  }

  const handleCrisisDetected = () => {
    setShowCrisisResources(true)
    setShowSupportOptions(true) // Auto-open support options when crisis detected
  }

  const handleStartChat = () => {
    setShowChat(true)
    // Small delay to ensure smooth transition
    setTimeout(() => {
      chatRef.current?.querySelector('input')?.focus()
    }, 300)
  }

  const handleConnectToAdvocate = () => {
    setIsLiveChat(true)
    // Add connecting message
    const connectingMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: 'Connecting you to a crisis advocate...',
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, connectingMessage])

    // Wait 5 seconds, then add advocate message
    setTimeout(() => {
      const advocateMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'advocate',
        content: 'Hi, I\'m Sarah, a crisis advocate. I\'m here to listen and support you. This is a safe, confidential space. How can I help you today?',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, advocateMessage])
    }, 5000)
  }

  const handleBackToHome = () => {
    setShowChat(false)
    setMessages([])
    setShowCrisisResources(false)
    setIsLiveChat(false)
  }

  // Show landing page first
  if (!showChat) {
    return (
      <main className="min-h-screen">
        <LandingPage onStartChat={handleStartChat} />
      </main>
    )
  }

  // Show chat interface after user clicks "Start Chat"
  return (
    <main className="min-h-screen flex flex-col items-center p-6 pb-24 md:pb-6">
      {/* Logo at top - centered and mobile responsive */}
      <div className="w-full max-w-4xl mb-6 flex justify-center">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <div className="text-xl md:text-2xl font-bold text-gray-900">
            cr<span className="text-cyan-400">AI</span>sis care
          </div>
        </div>
      </div>

      <div className="w-full max-w-4xl flex flex-col">
        {/* Back Button */}
        <button
          onClick={handleBackToHome}
          className="mb-4 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors self-start group"
        >
          <svg
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="text-sm font-medium">Back to home</span>
        </button>
        
        {/* Chat Interface */}
        <div ref={chatRef} className="w-full">
          <ChatInterface
            messages={messages}
            onNewMessage={handleNewMessage}
            onCrisisDetected={handleCrisisDetected}
            isLiveChat={isLiveChat}
          />
        </div>
      </div>

      {/* Support Options Popover - Fixed at bottom on mobile, expandable */}
      <div className={`fixed bottom-0 left-0 right-0 md:relative md:mt-6 md:max-w-4xl md:mx-auto transition-all duration-300 ${
        showSupportOptions ? 'md:block' : ''
      }`}>
        {!showSupportOptions ? (
          <button
            onClick={() => setShowSupportOptions(true)}
            className="w-full md:w-auto bg-blue-600 text-white px-6 py-4 rounded-t-2xl md:rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:bg-blue-700 transition-colors md:mx-auto"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
            More Support Options
          </button>
        ) : (
          <div className="bg-white rounded-t-2xl md:rounded-2xl shadow-2xl p-5 md:p-6 max-h-[70vh] md:max-h-none overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {showCrisisResources ? 'Immediate Support Resources' : 'Support Options'}
              </h2>
              <button
                onClick={() => setShowSupportOptions(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close support options"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <SideCard
              showCrisisResources={showCrisisResources}
              messageCount={messages.length}
              onConnectToAdvocate={handleConnectToAdvocate}
            />
          </div>
        )}
      </div>
    </main>
  )
}

