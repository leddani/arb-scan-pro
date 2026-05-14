export type Tier = 'free' | 'pro'

export type Sport = 'soccer' | 'basketball' | 'tennis' | 'baseball' | 'hockey' | 'football' | 'default'

export interface User {
  id: string
  email: string
  tier: Tier
  created_at: string
}

export interface ArbOpportunity {
  id: string
  sport: Sport
  event: string
  market: string
  bookmaker_a: string
  odds_a: number
  bookmaker_b: string
  odds_b: number
  roi_percent: number
  stake_suggestion_a: number
  stake_suggestion_b: number
  found_at: string
  expires_at: string
  is_active: boolean
}

export interface AlertsConfig {
  user_id: string
  min_roi: number
  sports_filter: Sport[]
  telegram_id: string | null
  email_alerts: boolean
}