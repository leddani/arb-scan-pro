'use client'

import { motion } from 'framer-motion'

export default function AlertsPage() {
  return (
    <main className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Alerts</h1>
        <p className="text-gray-400 text-sm">Configure notification preferences</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8 bg-card border border-border rounded-xl text-center"
      >
        <div className="text-5xl mb-4">📱</div>
        <h2 className="text-xl font-bold mb-2">Telegram Alerts</h2>
        <p className="text-gray-400 mb-6">
          Get instant notifications when arbitrage opportunities match your criteria.
        </p>
        <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-medium">
          Coming in v2
        </div>
      </motion.div>

      <div className="mt-6 p-6 bg-card border border-border rounded-xl">
        <h3 className="font-semibold mb-4">Email Notifications (v1)</h3>
        <div className="space-y-4">
          <label className="flex items-center justify-between">
            <span className="text-sm">High ROI alerts (≥2%)</span>
            <input
              type="checkbox"
              className="w-5 h-5 rounded bg-background border-border text-accent focus:ring-accent"
              defaultChecked
            />
          </label>
          <label className="flex items-center justify-between">
            <span className="text-sm">New opportunities</span>
            <input
              type="checkbox"
              className="w-5 h-5 rounded bg-background border-border text-accent focus:ring-accent"
            />
          </label>
        </div>
        <button className="w-full mt-4 py-3 bg-background border border-border rounded-xl text-sm hover:border-accent/50 transition-colors">
          Save Preferences
        </button>
      </div>
    </main>
  )
}