import { FrostRiskResponse } from '../types/frost'

export function calculateFrostRisk(
  temperature: number,
  altitude: number
): FrostRiskResponse {
  let risk: FrostRiskResponse['risk'] = 'low'

  if (temperature <= 2 && altitude > 2500) {
    risk = 'high'
  } else if (temperature <= 5) {
    risk = 'medium'
  }

  return {
    risk,
    temperature,
    altitude,
  }
}
