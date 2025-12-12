'use client'

import { useState } from 'react'

interface CallbackModalProps {
  onClose: () => void
}

export default function CallbackModal({ onClose }: CallbackModalProps) {
  const [step, setStep] = useState<'form' | 'confirmation'>('form')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [bestTimes, setBestTimes] = useState('')
  const [selectedTime, setSelectedTime] = useState<string>('')

  const suggestedTimes = [
    'In 5 minutes',
    'In 1 hour',
    'In 5 hours',
    'Tomorrow same time',
  ]

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
    setBestTimes(time)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, this would submit the data
    setStep('confirmation')
  }

  if (step === 'confirmation') {
    return (
      <div
        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Request Received
            </h2>
            <p className="text-gray-600 mb-6">
              We've received your callback request. An advocate will call you at the best time you indicated.
            </p>
            <button
              onClick={onClose}
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Request a Callback
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          We'll call you back at a time that works for you. Your information is completely confidential.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="(555) 123-4567"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="times" className="block text-sm font-medium text-gray-700 mb-2">
              Best Times to Call
            </label>
            <div className="mb-3">
              <div className="text-xs text-gray-600 mb-2">Suggested times:</div>
              <div className="flex flex-wrap gap-2">
                {suggestedTimes.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => handleTimeSelect(time)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                      selectedTime === time
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              id="times"
              value={bestTimes}
              onChange={(e) => {
                setBestTimes(e.target.value)
                setSelectedTime('')
              }}
              placeholder="Or specify your preferred time (e.g., Weekdays after 5pm, or weekends anytime)"
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              required
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

