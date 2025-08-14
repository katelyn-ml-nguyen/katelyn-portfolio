'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from "framer-motion";

const thoughtsByTime = {
  morning: ["Rise and shine 🌞", "Today is yours to shape", "Breathe in brilliance"],
  afternoon: ["Keep building 🚀", "Focus fuels progress", "You’re in the zone"],
  evening: ["Reflect and recharge", "Celebrate small wins", "Let go of the noise"],
  night: ["Dream boldly 🌙", "The stars are listening", "Rest is power"]
};

const themes = {
  uplifting: { bg: "#d1f7c4", color: "#2f6f4f", emoji: "🌞" },
  reflective: { bg: "#f0e6ff", color: "#5a3e9b", emoji: "🌙" },
  playful: { bg: "#ffeaa7", color: "#d63031", emoji: "🎉" },
  calm: { bg: "#cceeff", color: "#006994", emoji: "🧘" }
};


const getToneTheme = (text: string) => {
  if (text.includes("breathe") || text.includes("calm")) return "calm";
  if (text.includes("dream") || text.includes("wonder")) return "reflective";
  if (text.includes("go!") || text.includes("win")) return "uplifting";
  return "playful"; // default
};


const getTimePeriod = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 11 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 21) return "evening";
  return "night";
};


export default function ThoughtBubble() {
  const [index, setIndex] = useState(0);
  const timePeriod = getTimePeriod();
  const thoughts = thoughtsByTime[timePeriod];
  const currentThought = thoughts[index];
  const tone = getToneTheme(currentThought);
  const theme = themes[tone];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % thoughts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [thoughts]);

  return (
    <div className="fixed top-10 right-10 z-50">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentThought}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.6 }}
          style={{
            backgroundColor: theme.bg,
            color: theme.color
          }}
          className="shadow-lg rounded-full px-6 py-3 text-lg font-medium"
        >
          {theme.emoji} {currentThought}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
