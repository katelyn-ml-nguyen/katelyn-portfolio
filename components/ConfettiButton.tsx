'use client'

import { useState, useRef } from 'react'
import { Button } from './ui/button'

interface ConfettiButtonProps {
  text: string
}

const confettiEmojis = ['✨', '💫', '🌟', '🎉', '🎊', '💥', '🔥', '💖', '⭐', '🪩']

export default function ConfettiButton({ text }: ConfettiButtonProps) {
  const [confettiItems, setConfettiItems] = useState<number[]>([])
  const buttonRef = useRef<HTMLButtonElement>(null)

  const shootConfetti = () => {
    const particles = Array.from({ length: 10 }, (_, i) => i)
    setConfettiItems(particles)

    setTimeout(() => setConfettiItems([]), 3000)
  }

  return (
    <div className="relative w-full">
      <Button
        ref={buttonRef}
        onClick={shootConfetti}
        variant="default"
        className="font-semibold text-lg text-black cursor-pointer 
        p-0
        bg-transparent border-none shadow-none
        hover:bg-transparent hover:border-none hover:shadow-none
        dark:text-cyan-800"
      >
        {text}
      </Button>

      {/* Confetti Layer */}
      {confettiItems.map((_, index) => {
        const emoji = confettiEmojis[index % confettiEmojis.length]
        const startX = Math.random() * 200 - 100 // wider horizontal spread
        const startY = Math.random() * 20 - 100// slight vertical offset
        const offsetX = Math.random() * 100 - 50 // animation spread
        const offsetY = Math.random() * 60 + 60
        const rotate = Math.random() * 720

        return (
          <span
            key={index}
            className="absolute text-2xl animate-burst"
            style={{
              left: `calc(50% + ${startX}px)`,
              top: `calc(100% + ${startY}px)`,
              animationDelay: `${Math.random() * 0.5}s`,
              '--offsetX': `${offsetX}px`,
              '--offsetY': `${offsetY}px`,
              '--rotate': `${rotate}deg`,
            } as React.CSSProperties}
          >
            {emoji}
          </span>
        )
      })}

      {/* Custom Animation */}
      <style jsx>{`
        @keyframes burst {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(var(--offsetX), var(--offsetY)) rotate(var(--rotate));
            opacity: 0;
          }
        }
        .animate-burst {
          animation: burst 2s ease-out forwards;
          position: absolute;
        }
      `}</style>
    </div>
  )
}
