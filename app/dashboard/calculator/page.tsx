'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { calculateStakes } from '@/lib/utils/arb-calculator'

export default function CalculatorPage() {
  const [bankroll, setBankroll] = useState('')
  const [oddsA, setOddsA] = useState('')
  const [oddsB, setOddsB] = useState('')
  const [result, setResult] = useState<ReturnType<typeof calculateStakes> | null>(null)

  const handleCalculate = () => {
    const a = parseFloat(oddsA)
    const b = parseFloat(oddsB)
    const bank = parseFloat(bankroll)

    if (a > 0 && b > 0 && bank > 0) {
      setResult(calculateStakes(bank, a, b))
    }
  }

  return (
    <main className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Stake Calculator</h1>
        <p className="text-gray-400 text-sm">Calculate optimal stakes for arbitrage</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Bankroll (€)</label>
          <input
            type="number"
            value={bankroll}
            onChange={(e) => setBankroll(e.target.value)}
            className="w-full px-4 py-4 bg-card border border-border rounded-xl text-2xl font-mono focus:outline-none focus:border-accent"
            placeholder="1000"
            min="1"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Odds A (Pinnacle)</label>
            <input
              type="number"
              value={oddsA}
              onChange={(e) => setOddsA(e.target.value)}
              className="w-full px-4 py-4 bg-card border border-border rounded-xl text-xl font-mono focus:outline-none focus:border-accent"
              placeholder="2.10"
              step="0.01"
              min="1.01"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Odds B (Sprintwin)</label>
            <input
              type="number"
              value={oddsB}
              onChange={(e) => setOddsB(e.target.value)}
              className="w-full px-4 py-4 bg-card border border-border rounded-xl text-xl font-mono focus:outline-none focus:border-accent"
              placeholder="2.10"
              step="0.01"
              min="1.01"
            />
          </div>
        </div>

        <button
          onClick={handleCalculate}
          className="w-full py-4 bg-accent text-background font-semibold rounded-xl tap-target"
        >
          Calculate Stakes
        </button>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {result.roi <= 0 ? (
              <div className="p-4 bg-danger/10 border border-danger/20 rounded-xl text-danger">
                No arbitrage opportunity. Total probability ≥ 100%.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-card border border-border rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">Stake Pinnacle</p>
                    <p className="text-2xl font-bold font-mono">€{result.stakeA.toFixed(2)}</p>
                  </div>
                  <div className="p-4 bg-card border border-border rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">Stake Sprintwin</p>
                    <p className="text-2xl font-bold font-mono">€{result.stakeB.toFixed(2)}</p>
                  </div>
                </div>

                <div className="p-4 bg-accent/10 border border-accent/20 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Guaranteed Profit</span>
                    <span className="text-2xl font-bold text-accent font-mono">
                      €{result.profit.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">ROI</span>
                    <span className="text-lg font-bold text-accent font-mono">
                      {result.roi.toFixed(2)}%
                    </span>
                  </div>
                </div>

                <div className="text-center text-sm text-gray-500">
                  Total stake: €{(result.stakeA + result.stakeB).toFixed(2)}
                </div>
              </>
            )}
          </motion.div>
        )}
      </div>
    </main>
  )
}