'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import BottomSheet from '@/components/mobile/BottomSheet'
import type { ArbOpportunity } from '@/lib/types/arb.types'

interface OpportunityCardProps {
  opportunity: ArbOpportunity
}

export default function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const sportEmoji = getSportEmoji(opportunity.sport)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={() => setIsDetailOpen(true)}
        className="p-4 bg-card border border-border rounded-xl cursor-pointer active:scale-[0.98] transition-transform"
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{sportEmoji}</span>
            <div>
              <p className="font-medium text-sm truncate max-w-[200px]">{opportunity.event}</p>
              <p className="text-xs text-gray-500">{opportunity.market}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-2xl font-bold text-accent font-mono">{opportunity.roi_percent}%</span>
            <span className="text-xs text-gray-500">ROI</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex-1">
            <p className="text-gray-400 truncate">{opportunity.bookmaker_a}</p>
            <p className="font-mono text-lg">{opportunity.odds_a}</p>
          </div>
          <div className="px-4 text-gray-600">vs</div>
          <div className="flex-1 text-right">
            <p className="text-gray-400 truncate">{opportunity.bookmaker_b}</p>
            <p className="font-mono text-lg">{opportunity.odds_b}</p>
          </div>
        </div>

        <p className="text-xs text-gray-500 mt-3 text-center">Tap for details</p>
      </motion.div>

      <BottomSheet
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title={`${sportEmoji} ${opportunity.event}`}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-background rounded-xl">
              <p className="text-xs text-gray-500 mb-1">{opportunity.bookmaker_a}</p>
              <p className="text-2xl font-bold font-mono">{opportunity.odds_a}</p>
              <p className="text-sm text-gray-400 mt-2">Stake: {opportunity.stake_suggestion_a}</p>
            </div>
            <div className="p-4 bg-background rounded-xl">
              <p className="text-xs text-gray-500 mb-1">{opportunity.bookmaker_b}</p>
              <p className="text-2xl font-bold font-mono">{opportunity.odds_b}</p>
              <p className="text-sm text-gray-400 mt-2">Stake: {opportunity.stake_suggestion_b}</p>
            </div>
          </div>

          <div className="p-4 bg-accent/10 border border-accent/20 rounded-xl">
            <p className="text-xs text-gray-400 mb-1">Guaranteed Profit</p>
            <p className="text-2xl font-bold text-accent font-mono">
              €{(opportunity.stake_suggestion_a * opportunity.roi_percent / 100).toFixed(2)}
            </p>
          </div>

          <div className="text-xs text-gray-500">
            <p>Found: {new Date(opportunity.found_at).toLocaleString()}</p>
            <p>Expires: {new Date(opportunity.expires_at).toLocaleString()}</p>
          </div>
        </div>
      </BottomSheet>
    </>
  )
}

function getSportEmoji(sport: string): string {
  const map: Record<string, string> = {
    soccer: '⚽',
    basketball: '🏀',
    tennis: '🎾',
    baseball: '⚾',
    hockey: '🏒',
    football: '🏈',
    default: '🏆'
  }
  return map[sport.toLowerCase()] || map.default
}