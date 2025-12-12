export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  }

  const textSizes = {
    sm: 'text-[8px]',
    md: 'text-[10px]',
    lg: 'text-xs',
  }

  const heartSizes = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
  }

  return (
    <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
      <div className="w-full h-full rounded-full bg-gray-900 flex flex-col items-center justify-center relative">
        {/* Heart symbol - ribbon-like intertwined design */}
        <div className={`absolute ${size === 'lg' ? 'top-2' : size === 'md' ? 'top-1.5' : 'top-1.5'}`}>
          <svg
            className={`${heartSizes[size]} text-cyan-400`}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ribbon-like heart - two intertwined shapes that cross */}
            <path
              d="M12 5C10 3 7 3 7 6C7 8 9 10 12 12C15 10 17 8 17 6C17 3 14 3 12 5Z"
              fill="currentColor"
              opacity="0.9"
            />
            {/* Left ribbon crossing over */}
            <path
              d="M8 7L6 9L7 11L9 10"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Right ribbon crossing over */}
            <path
              d="M16 7L18 9L17 11L15 10"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Center crossing point */}
            <circle cx="12" cy="9" r="1" fill="currentColor" />
          </svg>
        </div>
        {/* Text below heart */}
        <div className={`absolute ${size === 'lg' ? 'bottom-3' : 'bottom-2'} left-0 right-0 text-center ${textSizes[size]}`}>
          <div className="text-white font-medium leading-tight">
            cr<span className="text-cyan-400">AI</span>sis
          </div>
          <div className="text-white font-medium leading-tight">care</div>
        </div>
      </div>
    </div>
  )
}

