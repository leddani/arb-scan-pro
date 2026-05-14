'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { ArbOpportunity } from '@/lib/types/arb.types'
import OpportunityCard from '@/components/opportunities/OpportunityCard'
import LiveIndicator from '@/components/opportunities/LiveIndicator'

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<ArbOpportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'high'>('all')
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
        setOpportunities(prev => {
          const exists = prev.some(o => o.id === payload.new.id)
          if (exists) return prev
          return [payload.new as ArbOpportunity, ...prev]
        })
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const fetchOpportunities = async () => {
    let query = supabase
      .from('arb_opportunities')
      .select('*')
      .eq('is_active', true)
      .order('roi_percent', { ascending: false })

    if (filter === 'high') {
      query = query.gte('roi_percent', 2)
    }

    const { data, error } = await query.limit(50)

    if (!error && data) {
      setOpportunities(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchOpportunities()
  }, [filter])

  return (
    <main className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Opportunities</h1>
          <p className="text-gray-400 text-sm">{opportunities.length} active</p>
        </div>
        <LiveIndicator />
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <FilterButton
          active={filter === 'all'}
          onClick={() => setFilter('all')}
        >
          All
        </FilterButton>
        <FilterButton
          active={filter === 'high'}
          onClick={() => setFilter('high')}
        >
          ROI ≥ 2%
        </FilterButton>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      ) : opportunities.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">⚡</p>
          <p className="text-gray-400">No opportunities found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {opportunities.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} />
          ))}
        </div>
      )}
    </main>
  )
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors tap-target ${
        active
          ? 'bg-accent text-background'
          : 'bg-card border border-border text-gray-400 hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}