'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'

interface User {
  email: string
  tier: 'free' | 'pro'
  created_at: string
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (authUser) {
      const { data } = await supabase
        .from('users')
        .select('email, tier, created_at')
        .eq('id', authUser.id)
        .single()

      if (data) {
        setUser({ ...data, email: authUser.email })
      } else {
        setUser({
          email: authUser.email || '',
          tier: 'free',
          created_at: authUser.created_at || ''
        })
      }
    }
    setLoading(false)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    window.location.href = '/auth/login'
  }

  if (loading) {
    return (
      <main className="p-6 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </main>
    )
  }

  return (
    <main className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Profile</h1>
        <p className="text-gray-400 text-sm">Account settings</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="p-6 bg-card border border-border rounded-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-2xl font-bold text-accent">
              {user?.email?.[0]?.toUpperCase() || '?'}
            </div>
            <div>
              <p className="font-semibold">{user?.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <TierBadge tier={user?.tier || 'free'} />
              </div>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Member since</span>
              <span>{user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Daily opportunities</span>
              <span>{user?.tier === 'free' ? '3' : '∞'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Refresh rate</span>
              <span>{user?.tier === 'free' ? '5 min delay' : '90 seconds'}</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-card border border-border rounded-xl">
          <h3 className="font-semibold mb-4">Subscription</h3>
          {user?.tier === 'free' ? (
            <div>
              <p className="text-sm text-gray-400 mb-4">
                Upgrade to Pro for unlimited opportunities and real-time alerts.
              </p>
              <button className="w-full py-3 bg-accent text-background font-semibold rounded-xl">
                Upgrade to Pro — $29/mo
              </button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Stripe integration coming in v2
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Pro Plan</p>
                <p className="text-sm text-gray-400">$29/month</p>
              </div>
              <span className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">Active</span>
            </div>
          )}
        </div>

        <button
          onClick={handleSignOut}
          className="w-full py-3 bg-background border border-border rounded-xl text-gray-400 hover:text-white hover:border-danger/50 transition-colors"
        >
          Sign Out
        </button>
      </motion.div>
    </main>
  )
}

function TierBadge({ tier }: { tier: 'free' | 'pro' }) {
  return (
    <span
      className={`px-3 py-1 text-xs font-bold rounded-full ${
        tier === 'pro'
          ? 'bg-accent/10 text-accent border border-accent/20'
          : 'bg-gray-600/20 text-gray-400 border border-gray-600/30'
      }`}
    >
      {tier.toUpperCase()}
    </span>
  )
}