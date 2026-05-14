export function calculateArb(oddsA: number, oddsB: number): {
  roi: number
  stakeA: number
  stakeB: number
  profit: number
} | null {
  const impliedProbA = 1 / oddsA
  const impliedProbB = 1 / oddsB
  const totalProb = impliedProbA + impliedProbB

  if (totalProb >= 1) {
    return null
  }

  const roi = ((1 - totalProb) / totalProb) * 100

  const totalStake = 1000
  const stakeA = totalStake / oddsA
  const stakeB = totalStake / oddsB

  const profit = totalStake * roi / 100

  return {
    roi: Math.round(roi * 100) / 100,
    stakeA: Math.round(stakeA * 100) / 100,
    stakeB: Math.round(stakeB * 100) / 100,
    profit: Math.round(profit * 100) / 100
  }
}

export function calculateStakes(
  bankroll: number,
  oddsA: number,
  oddsB: number
): { stakeA: number; stakeB: number; profit: number; roi: number } {
  const result = calculateArb(oddsA, oddsB)

  if (!result) {
    return { stakeA: 0, stakeB: 0, profit: 0, roi: 0 }
  }

  const multiplier = bankroll / 1000

  return {
    stakeA: Math.round(result.stakeA * multiplier * 100) / 100,
    stakeB: Math.round(result.stakeB * multiplier * 100) / 100,
    profit: Math.round(result.profit * multiplier * 100) / 100,
    roi: result.roi
  }
}