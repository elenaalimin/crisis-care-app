interface SideCardProps {
  showCrisisResources: boolean
}

export default function SideCard({ showCrisisResources }: SideCardProps) {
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

  const supportOptions = [
    {
      title: 'Talk to a Live Advocate',
      description: 'Connect with a trained advocate who can provide immediate support and guidance.',
      action: 'Request Callback',
    },
    {
      title: 'Schedule a Callback',
      description: 'We\'ll call you back at a time that works for you.',
      action: 'Schedule',
    },
    {
      title: 'Anonymous Guidance',
      description: 'Continue chatting here for information and support without sharing personal details.',
      action: 'Continue Chat',
    },
  ]

  return (
    <div className="bg-white/90 rounded-3xl p-5 shadow-[0_18px_45px_rgba(15,23,42,0.12)] flex flex-col gap-3 self-start">
      {showCrisisResources ? (
        <>
          <h2 className="text-base font-semibold text-gray-900 mb-1">
            Immediate Support Resources
          </h2>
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
        </>
      ) : (
        <>
          <h2 className="text-base font-semibold text-gray-900 mb-1">
            Support Options
          </h2>
          <div className="space-y-3">
            {supportOptions.map((option, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-slate-200 bg-gray-50 hover:bg-blue-50 transition-colors"
              >
                <div className="font-semibold text-sm text-gray-900 mb-1">
                  {option.title}
                </div>
                <div className="text-xs text-gray-600 mb-2">
                  {option.description}
                </div>
                <button className="text-xs font-semibold text-blue-600 hover:text-blue-700">
                  {option.action} →
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="mt-2 pt-3 border-t border-gray-200">
        <div className="text-xs text-gray-500 leading-relaxed">
          <strong>Remember:</strong> You are not alone. There are people who want to help. 
          This prototype is for demonstration purposes only.
        </div>
      </div>
    </div>
  )
}

