export type FrostRiskLevel = 'low' | 'medium' | 'high'

export interface FrostRiskResponse {
  risk: FrostRiskLevel
  temperature: number
  altitude: number
}
