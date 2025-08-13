'use client'

import { useState } from 'react'
import AnimatedIntro from '@/components/ui/animations/AnimatedIntro'
import { Button } from './ui/button'

export default function HowdyButton() {
  const [showIntro, setShowIntro] = useState(false)

  const handleIntroComplete = () => {
    setShowIntro(false)
  }

  const triggerIntro = () => {
    setShowIntro(true)
  }

  return (
    <>
      {showIntro && <AnimatedIntro onComplete={handleIntroComplete} />}

      <Button
        onClick={triggerIntro}
        variant="outline"
        size="icon"
        disabled={showIntro}
        className={`w-full flex items-center my-2 transition-opacity ${
          showIntro ? "opacity-50 cursor-not-allowed" : "dark:hover:bg-accent/50 dark:text-white"
        }`}
      >
        Show Howdy Screen Again!
      </Button>
    </>
  )
}
