'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export default function AnimatedIntro({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true)
  const [showArrow, setShowArrow] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      triggerExit()
    }

    window.addEventListener('wheel', handleScroll)
    window.addEventListener('touchstart', handleScroll)

    const arrowTimer = setTimeout(() => {
      setShowArrow(true)
    }, 1000)

    return () => {
      window.removeEventListener('wheel', handleScroll)
      window.removeEventListener('touchstart', handleScroll)
      clearTimeout(arrowTimer)
    }
  }, [])

  const triggerExit = () => {
    setIsExiting(true)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <>

        <div
        className='fixed top-0 left-0 w-screen h-screen flex items-center justify-center z-50'>
          
          <motion.img
          initial={{ y: '100vh' }}
          // animate={{ y: 0 }}
          animate={isExiting ? { y: '-100vh' } : { y: 0 }}
          exit={{ y: '-100vh' }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          onAnimationComplete={() => {
            if (isExiting) {
              setIsVisible(false)
              onComplete()
            }
          }}
          src="/website_logos/KN-circle-logo-black-transparent.png" 
          alt="KN Logo" 
          className="opacity-25 w-[30vw] h-[30vw] object-contain dark:hidden" > 
          </motion.img>


          <motion.img
          initial={{ y: '100vh' }}
          // animate={{ y: 0 }}
          animate={isExiting ? { y: '-100vh' } : { y: 0 }}
          exit={{ y: '-100vh' }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          onAnimationComplete={() => {
            if (isExiting) {
              setIsVisible(false)
              onComplete()
            }
          }}
          src="/website_logos/KN-circle-logo-white-transparent.png" 
          alt="KN Logo" 
          className="opacity-25 w-[30vw] h-[30vw] object-contain hidden dark:block" > 
          </motion.img>
        </div>


        <motion.div
          initial={{ y: '100vh' }}
          // animate={{ y: 0 }}
          animate={isExiting ? { y: '-100vh' } : { y: 0 }}
          exit={{ y: '-100vh' }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          onAnimationComplete={() => {
            if (isExiting) {
              setIsVisible(false)
              onComplete()
            }
          }}
          className="fixed top-0 left-0 w-full h-screen bg-black/70 z-200 flex flex-col items-center justify-center"
        >


          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-5xl font-extrabold text-center 
              bg-gradient-to-r from-sky-200 via-cyan-300 to-purple-500 
              bg-clip-text text-transparent drop-shadow-[0_0_12px_white] z-1000"
          >
            H O W D Y ! ! !
          </motion.h1>


          {showArrow && (
            <motion.button
              onClick={triggerExit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mt-8"
            >
              <ArrowDown className="animate-bounce text-white text-8xl" />
            </motion.button>
          )}
        </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
