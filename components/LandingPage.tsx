'use client'

import Logo from './Logo'
import CallSupportModal from './CallSupportModal'
import { useState } from 'react'

interface LandingPageProps {
  onStartChat: () => void
}

export default function LandingPage({ onStartChat }: LandingPageProps) {
  const [showCallModal, setShowCallModal] = useState(false)

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 text-center animate-fade-in">
        {/* Logo */}
        <div className="mb-8 animate-fade-in-up">
          <Logo size="lg" />
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 max-w-3xl leading-tight animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          You are not alone. Support starts here, on your terms.
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          A confidential space to talk, breathe, and get guidance — whether through our trauma-informed AI or a live advocate.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <button
            onClick={onStartChat}
            className="bg-blue-600 text-white px-8 py-4 rounded-full text-base font-semibold flex items-center justify-center gap-2 transition-all hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(37,99,235,0.35)] shadow-[0_10px_25px_rgba(37,99,235,0.3)] min-w-[180px]"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            Start Chat
          </button>

          <button
            onClick={() => setShowCallModal(true)}
            className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-full text-base font-semibold flex items-center justify-center gap-2 transition-all hover:bg-blue-50 hover:-translate-y-0.5 min-w-[180px]"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Call Now
          </button>
        </div>
      </div>

      {/* Call Support Modal */}
      {showCallModal && (
        <CallSupportModal onClose={() => setShowCallModal(false)} />
      )}
    </>
  )
}

