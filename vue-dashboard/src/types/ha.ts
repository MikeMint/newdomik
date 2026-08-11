export interface HAEntity {
  entity_id: string
  state: string
  attributes: Record<string, any>
  last_changed: string
  last_updated: string
}

export interface HAState {
  entities: Record<string, HAEntity>
}

export interface BoilerData {
  temperature: number
  target: number
  modulation: number
  flame: boolean
  heating: boolean
  dhw: boolean
  relay: boolean
  error: string
  opentherm: boolean
}

export interface BreakerData {
  state: boolean
  voltage: number
  current: number
  power: number
  energy: number
  temperature: number
}

export interface LightSwitchData {
  left: boolean
  right: boolean
}
