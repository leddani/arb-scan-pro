import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const supabase = await createClient()

    const {
      sport,
      event,
      market,
      bookmaker_a,
      odds_a,
      bookmaker_b,
      odds_b,
      roi_percent,
      stake_suggestion_a,
      stake_suggestion_b,
      expires_at
    } = body

    const { error } = await supabase
      .from('arb_opportunities')
      .insert({
        sport,
        event,
        market,
        bookmaker_a,
        odds_a,
        bookmaker_b,
        odds_b,
        roi_percent,
        stake_suggestion_a,
        stake_suggestion_b,
        expires_at,
        is_active: true
      })

    if (error) {
      console.error('Webhook error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Webhook parse error:', err)
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}