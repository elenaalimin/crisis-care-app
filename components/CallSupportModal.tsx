'use client'

interface CallSupportModalProps {
  onClose: () => void
}

export default function CallSupportModal({ onClose }: CallSupportModalProps) {
  const handleConnect = (option: string) => {
    // Placeholder - in real app, this would initiate the call
    console.log(`Connecting to: ${option}`)
    // For demo, just show an alert
    alert(`This is a demo. In a real application, this would connect you to: ${option}`)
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
        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Call Support Options
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Choose how you'd like to connect with a live advocate.
        </p>

        {/* Options */}
        <div className="space-y-3 mb-6">
          <button
            onClick={() => handleConnect('Crisis Advocate')}
            className="w-full bg-blue-600 text-white px-6 py-3.5 rounded-xl font-semibold transition-all hover:bg-blue-700 hover:-translate-y-0.5 shadow-md"
          >
            Connect to Crisis Advocate
          </button>

          <button
            onClick={() => handleConnect('Callback')}
            className="w-full bg-white text-gray-900 border-2 border-gray-200 px-6 py-3.5 rounded-xl font-semibold transition-all hover:bg-gray-50 hover:border-gray-300"
          >
            Request a Callback
          </button>

          <button
            onClick={() => handleConnect('Anonymous Guidance')}
            className="w-full bg-white text-gray-900 border-2 border-gray-200 px-6 py-3.5 rounded-xl font-semibold transition-all hover:bg-gray-50 hover:border-gray-300"
          >
            Anonymous Phone Guidance
          </button>
        </div>

        {/* Cancel */}
        <button
          onClick={onClose}
          className="w-full text-gray-600 text-sm font-medium py-2 hover:text-gray-900 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

