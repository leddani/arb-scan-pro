export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          tier: 'free' | 'pro'
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          tier?: 'free' | 'pro'
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          tier?: 'free' | 'pro'
          created_at?: string
        }
      }
      arb_opportunities: {
        Row: {
          id: string
          sport: string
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
        Insert: Omit<Row, 'id'>
        Update: Partial<Insert>
      }
      alerts_config: {
        Row: {
          user_id: string
          min_roi: number
          sports_filter: string[]
          telegram_id: string | null
          email_alerts: boolean
        }
        Insert: Omit<Row, 'telegram_id'>
        Update: Partial<Insert>
      }
    }
  }
}