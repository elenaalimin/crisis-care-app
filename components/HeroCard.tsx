interface HeroCardProps {
  onStartConversation?: () => void
}

export default function HeroCard({ onStartConversation }: HeroCardProps) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.12)] flex flex-col gap-4">
      <div className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
        Prototype Triage Flow
      </div>
      <h1 className="text-2xl font-bold text-gray-900">
        crAIsis care
      </h1>
      <p className="text-sm text-gray-600 leading-relaxed">
        A trauma-informed AI triage system for survivors of sexual violence. 
        This prototype demonstrates how AI can provide empathetic, non-judgmental 
        support while connecting survivors to appropriate resources.
      </p>
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={onStartConversation}
          className="bg-blue-600 text-gray-50 px-4.5 py-2.5 rounded-full text-sm font-semibold flex items-center justify-center gap-1.5 transition-all hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(37,99,235,0.35)] shadow-[0_10px_25px_rgba(37,99,235,0.3)]"
        >
          Start Conversation
        </button>
        <button className="bg-blue-50 text-gray-800 px-4.5 py-2.5 rounded-full text-sm font-semibold flex items-center justify-center gap-1.5 transition-all hover:bg-blue-100 hover:-translate-y-0.5">
          Learn More
        </button>
      </div>
      <p className="text-xs text-gray-500 -mt-1">
        ⚠️ This is a prototype for demonstration purposes only. Not a replacement for professional crisis support.
      </p>
    </div>
  )
}

