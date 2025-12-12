'use client'

import { useState, useEffect } from 'react'
import CallbackModal from './CallbackModal'

interface SideCardProps {
  showCrisisResources: boolean
  messageCount?: number
  onConnectToAdvocate?: () => void
}

export default function SideCard({ showCrisisResources, messageCount = 0, onConnectToAdvocate }: SideCardProps) {
  const [showExpanded, setShowExpanded] = useState(false)
  const [showCallbackModal, setShowCallbackModal] = useState(false)

  // Show expanded view after 3+ messages to avoid overwhelming users
  useEffect(() => {
    if (messageCount >= 3) {
      setShowExpanded(true)
    }
  }, [messageCount])

  const handleCrisisAdvocate = () => {
    if (onConnectToAdvocate) {
      onConnectToAdvocate()
    }
  }

  const handleCallback = () => {
    setShowCallbackModal(true)
  }

  const handleAnonymousGuidance = () => {
    // Show information about anonymous phone guidance
    alert('Anonymous Phone Guidance allows you to speak with a trained advocate over the phone while maintaining complete anonymity. You can call 800-656-4673 and choose to remain anonymous. The advocate can provide support, information, and guidance without requiring any personal information.')
  }

  const crisisResources = [
    {
      title: 'Emergency Services',
      number: '911',
      description: 'Call if you are in immediate danger',
      urgent: true,
    },
    {
      title: 'National Sexual Assault Hotline',
      number: '800-656-4673',
      description: '24/7 confidential support',
      urgent: false,
    },
    {
      title: 'Crisis Text Line',
      number: 'Text HOME to 741741',
      description: '24/7 crisis support via text',
      urgent: false,
    },
  ]

  if (showCrisisResources) {
    return (
      <>
        <div className="flex flex-col gap-3">
          <div className="space-y-3">
            {crisisResources.map((resource, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border-2 ${
                  resource.urgent
                    ? 'border-red-500 bg-red-50'
                    : 'border-blue-200 bg-blue-50'
                }`}
              >
                <div className="font-semibold text-sm text-gray-900 mb-1">
                  {resource.title}
                </div>
                <div
                  className={`text-lg font-bold mb-1 ${
                    resource.urgent ? 'text-red-600' : 'text-blue-600'
                  }`}
                >
                  {resource.number}
                </div>
                <div className="text-xs text-gray-600">{resource.description}</div>
              </div>
            ))}
          </div>
        </div>
        {showCallbackModal && <CallbackModal onClose={() => setShowCallbackModal(false)} />}
      </>
    )
  }

  // Show compact button view initially, expand after 3 messages
  if (!showExpanded) {
    return (
      <>
        <div className="flex flex-col gap-3">
          <div className="space-y-2.5">
            <button
              onClick={handleCrisisAdvocate}
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-all hover:-translate-y-0.5 shadow-md"
            >
              Talk to a Crisis Advocate
            </button>
            <button
              onClick={handleCallback}
              className="w-full bg-white text-gray-900 border-2 border-gray-200 px-4 py-3 rounded-xl font-semibold text-sm hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              Request a Callback
            </button>
            <button
              onClick={handleAnonymousGuidance}
              className="w-full bg-white text-gray-900 border-2 border-gray-200 px-4 py-3 rounded-xl font-semibold text-sm hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              Anonymous Phone Guidance
            </button>
          </div>
        </div>
        {showCallbackModal && <CallbackModal onClose={() => setShowCallbackModal(false)} />}
      </>
    )
  }

  // Expanded view with descriptions
  return (
    <>
      <div className="flex flex-col gap-3">
        <div className="space-y-3">
          <button
            onClick={handleCrisisAdvocate}
            className="w-full text-left p-3 rounded-xl border border-slate-200 bg-gray-50 hover:bg-blue-50 transition-colors"
          >
            <div className="font-semibold text-sm text-gray-900 mb-1">
              Talk to a Crisis Advocate
            </div>
            <div className="text-xs text-gray-600 mb-2">
              Connect with a trained advocate who can provide immediate support and guidance.
            </div>
            <div className="text-xs font-semibold text-blue-600">
              Connect →
            </div>
          </button>

          <button
            onClick={handleCallback}
            className="w-full text-left p-3 rounded-xl border border-slate-200 bg-gray-50 hover:bg-blue-50 transition-colors"
          >
            <div className="font-semibold text-sm text-gray-900 mb-1">
              Request a Callback
            </div>
            <div className="text-xs text-gray-600 mb-2">
              We'll call you back at a time that works for you.
            </div>
            <div className="text-xs font-semibold text-blue-600">
              Request →
            </div>
          </button>

          <button
            onClick={handleAnonymousGuidance}
            className="w-full text-left p-3 rounded-xl border border-slate-200 bg-gray-50 hover:bg-blue-50 transition-colors"
          >
            <div className="font-semibold text-sm text-gray-900 mb-1">
              Anonymous Phone Guidance
            </div>
            <div className="text-xs text-gray-600 mb-2">
              Get guidance over the phone while maintaining complete anonymity.
            </div>
            <div className="text-xs font-semibold text-blue-600">
              Learn More →
            </div>
          </button>
        </div>

        <div className="mt-2 pt-3 border-t border-gray-200">
          <div className="text-xs text-gray-500 leading-relaxed">
            <strong>Remember:</strong> You are not alone. There are people who want to help.
          </div>
        </div>
      </div>
      {showCallbackModal && <CallbackModal onClose={() => setShowCallbackModal(false)} />}
    </>
  )
}
