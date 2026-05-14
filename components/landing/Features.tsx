'use client'

import { motion } from 'framer-motion'

const features = [
  {
    emoji: '⚡',
    title: '90-Second Refresh',
    description: 'Scrapes Pinnacle & Sprintwin every 90 seconds for live arb opportunities'
  },
  {
    emoji: '📊',
    title: 'Smart Stake Calculator',
    description: 'Enter your bankroll, get exact stakes for both bookmakers instantly'
  },
  {
    emoji: '📱',
    title: 'Mobile-First Design',
    description: 'Optimized for iPhone. Check opportunities anywhere, anytime'
  },
  {
    emoji: '🎯',
    title: 'ROI Filter',
    description: 'Set minimum ROI threshold. Only see opportunities worth your time'
  },
  {
    emoji: '🆓',
    title: 'Free Tier',
    description: 'Start with 3 opportunities daily. No credit card required'
  },
  {
    emoji: '💎',
    title: 'Pro Tier',
    description: 'Unlimited opportunities, real-time access, advanced filters'
  }
]

export default function Features() {
  return (
    <section className="px-6 py-16 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          Everything You Need to <span className="text-accent">Win</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 bg-card border border-border rounded-xl"
            >
              <div className="text-3xl mb-4">{feature.emoji}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}