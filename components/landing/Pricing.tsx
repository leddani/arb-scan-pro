'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const tiers = [
  {
    name: 'FREE',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      '3 opportunities/day',
      '5-minute refresh delay',
      'Basic ROI filter',
      'Email support'
    ],
    cta: 'Get Started',
    highlighted: false
  },
  {
    name: 'PRO',
    price: '$29',
    period: '/month',
    description: 'For serious bettors',
    features: [
      'Unlimited opportunities',
      'Real-time (90s refresh)',
      'Advanced ROI filter',
      'Priority support',
      'Telegram alerts (v2)'
    ],
    cta: 'Go Pro',
    highlighted: true
  }
]

export default function Pricing() {
  return (
    <section className="px-6 py-16 bg-background" id="pricing">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          Simple <span className="text-accent">Pricing</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`p-8 rounded-2xl border ${
                tier.highlighted
                  ? 'bg-accent/5 border-accent/30'
                  : 'bg-card border-border'
              }`}
            >
              {tier.highlighted && (
                <div className="inline-block px-3 py-1 bg-accent text-background text-xs font-bold rounded-full mb-4">
                  MOST POPULAR
                </div>
              )}

              <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-bold">{tier.price}</span>
                <span className="text-gray-400">{tier.period}</span>
              </div>
              <p className="text-sm text-gray-400 mb-6">{tier.description}</p>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/auth/signup"
                className={`block w-full py-4 rounded-xl font-semibold text-center tap-target ${
                  tier.highlighted
                    ? 'bg-accent text-background'
                    : 'bg-card border border-border text-white hover:border-accent/50'
                }`}
              >
                {tier.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Stripe integration coming in v2. For now, tier is managed via your account.
        </p>
      </div>
    </section>
  )
}