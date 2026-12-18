export default function PageTransition({ phase }) {
  if (phase === 'idle') return null

  const isExiting = phase === 'exiting'

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 1020"
        preserveAspectRatio="none"
        className={`absolute inset-0 w-full h-[118vh] ${
          isExiting ? 'animate-wave-exit' : 'animate-wave-enter'
        }`}
        style={{ animationDelay: isExiting ? '110ms' : '0ms' }}
      >
        <path
          d="M0,120 Q720,0 1440,120 L1440,1020 L0,1020 Z"
          fill="#16A34A"
        />
      </svg>

      <svg
        viewBox="0 0 1440 1020"
        preserveAspectRatio="none"
        className={`absolute inset-0 w-full h-[118vh] ${
          isExiting ? 'animate-wave-exit' : 'animate-wave-enter'
        }`}
        style={{ animationDelay: isExiting ? '55ms' : '55ms' }}
      >
        <path
          d="M0,100 Q720,10 1440,100 L1440,1020 L0,1020 Z"
          fill="#0891B2"
        />
      </svg>

      <svg
        viewBox="0 0 1440 1020"
        preserveAspectRatio="none"
        className={`absolute inset-0 w-full h-[118vh] ${
          isExiting ? 'animate-wave-exit' : 'animate-wave-enter'
        }`}
        style={{ animationDelay: isExiting ? '0ms' : '110ms' }}
      >
        <path
          d="M0,80 Q720,20 1440,80 L1440,1020 L0,1020 Z"
          fill="#1C1F22"
        />
      </svg>

      <div
        className={`relative z-10 h-full flex items-center justify-center ${
          isExiting ? 'animate-logo-out' : 'animate-logo-in'
        }`}
      >
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-[#67E8F9]/30 blur-2xl"
          />
          <img
            alt="Sastha Water Technology"
            className="relative w-32 h-32 sm:w-44 sm:h-44 object-contain drop-shadow-[0_12px_32px_rgba(8,145,178,0.22)]"
            src="/logo.png"
          />
        </div>
      </div>
    </div>
  )
}
