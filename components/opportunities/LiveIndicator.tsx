'use client'

import { motion } from 'framer-motion'

export default function LiveIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-accent/10 rounded-full">
      <motion.span
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-2 h-2 rounded-full bg-accent"
      />
      <span className="text-xs text-accent font-medium">LIVE</span>
    </div>
  )
}