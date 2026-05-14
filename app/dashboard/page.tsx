'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import type { ArbOpportunity } from '@/lib/types/arb.types'
import LiveIndicator from '@/components/opportunities/LiveIndicator'

export default function DashboardPage() {
  const [opportunities, setOpportunities] = useState<ArbOpportunity[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchOpportunities()

    const channel = supabase
      .channel('arb_opportunities')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'arb_opportunities'
      }, (payload) => {
        setOpportunities(prev => [payload.new as ArbOpportunity, ...prev])
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const fetchOpportunities = async () => {
    const { data, error } = await supabase
      .from('arb_opportunities')
      .select('*')
      .eq('is_active', true)
      .order('roi_percent', { ascending: false })
      .limit(10)

    if (!error && data) {
      setOpportunities(data)
    }
    setLoading(false)
  }

  return (
    <main className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
          <p className="text-gray-400 text-sm">Real-time arbitrage opportunities</p>
        </div>
        <LiveIndicator />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      ) : opportunities.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">⚡</p>
          <p className="text-gray-400">No opportunities yet</p>
          <p className="text-sm text-gray-500 mt-2">Check back in 90 seconds</p>
        </div>
      ) : (
        <div className="space-y-4">
          {opportunities.map((opp, index) => (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 bg-card border border-border rounded-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{getSportEmoji(opp.sport)}</span>
                  <div>
                    <p className="font-medium">{opp.event}</p>
                    <p className="text-xs text-gray-500">{opp.market}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-accent font-mono">{opp.roi_percent}%</p>
                  <p className="text-xs text-gray-500">ROI</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div>
                  <p className="text-gray-400">{opp.bookmaker_a}</p>
                  <p className="font-mono text-lg">{opp.odds_a}</p>
                </div>
                <div className="px-4 text-gray-600">vs</div>
                <div className="text-right">
                  <p className="text-gray-400">{opp.bookmaker_b}</p>
                  <p className="font-mono text-lg">{opp.odds_b}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  )
}

function getSportEmoji(sport: string): string {
  const map: Record<string, string> = {
    soccer: '⚽', basketball: '🏀', tennis: '🎾',
    baseball: '⚾', hockey: '🏒', football: '🏈', default: '🏆'
  }
  return map[sport.toLowerCase()] || map.default
}