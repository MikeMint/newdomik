import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { HAEntity, BoilerData, BreakerData, LightSwitchData } from '../types/ha'

export const useHAStore = defineStore('ha', () => {
  const entities = ref<Record<string, HAEntity>>({})
  const connected = ref(false)
  const ws = ref<WebSocket | null>(null)

  const HA_URL = import.meta.env.VITE_HA_URL || 'http://localhost:8123'
  const HA_TOKEN = import.meta.env.VITE_HA_TOKEN || ''

  const boiler = computed<BoilerData>(() => {
    const temp = parseFloat(entities.value['sensor.smarttherm_temperatura_teplonositelia']?.state || '0')
    const target = parseFloat(entities.value['climate.smarttherm_kotel']?.attributes?.temperature || '40')
    const mod = parseFloat(entities.value['sensor.smarttherm_moduliatsiia']?.state || '0')
    const flame = entities.value['binary_sensor.smarttherm_gorelka']?.state === 'on'
    const heating = entities.value['binary_sensor.smarttherm_otoplenie']?.state === 'on'
    const dhw = entities.value['binary_sensor.smarttherm_goriachaia_voda']?.state === 'on'
    const relay = entities.value['switch.smarttherm_rele']?.state === 'on'
    const error = entities.value['sensor.smarttherm_oshibki']?.state || 'нет'
    const opentherm = entities.value['binary_sensor.smarttherm_opentherm']?.state === 'on'

    return { temperature: temp, target, modulation: mod, flame, heating, dhw, relay, error, opentherm }
  })

  const breaker = computed<BreakerData>(() => {
    const state = entities.value['switch.0x781c9dfffe2207d7']?.state === 'on'
    const voltage = parseFloat(entities.value['sensor.0x781c9dfffe2207d7_voltage']?.state || '0')
    const current = parseFloat(entities.value['sensor.0x781c9dfffe2207d7_current']?.state || '0')
    const power = parseFloat(entities.value['sensor.0x781c9dfffe2207d7_power']?.state || '0')
    const energy = parseFloat(entities.value['sensor.0x781c9dfffe2207d7_energy']?.state || '0')
    const temperature = parseFloat(entities.value['sensor.0x781c9dfffe2207d7_temperature']?.state || '0')

    return { state, voltage, current, power, energy, temperature }
  })

  const lights = computed<LightSwitchData>(() => {
    const left = entities.value['switch.0xa4c13882b2079b75_left']?.state === 'on'
    const right = entities.value['switch.0xa4c13882b2079b75_right']?.state === 'on'
    return { left, right }
  })

  async function fetchStates() {
    try {
      const res = await fetch(`${HA_URL}/api/states`, {
        headers: { 'Authorization': `Bearer ${HA_TOKEN}` }
      })
      if (!res.ok) throw new Error('Failed to fetch states')
      const states: HAEntity[] = await res.json()
      
      const newEntities: Record<string, HAEntity> = {}
      states.forEach(e => { newEntities[e.entity_id] = e })
      entities.value = newEntities
      connected.value = true
    } catch (err) {
      console.error('Fetch error:', err)
      connected.value = false
    }
  }

  function connectWebSocket() {
    const wsUrl = HA_URL.replace('http', 'ws') + '/api/websocket'
    const socket = new WebSocket(wsUrl)

    socket.onopen = () => {
      console.log('WebSocket connected')
      socket.send(JSON.stringify({ type: 'auth', access_token: HA_TOKEN }))
    }

    socket.onmessage = (event) => {
      const msg = JSON.parse(event.data)
      
      if (msg.type === 'auth_ok') {
        console.log('Authenticated')
        socket.send(JSON.stringify({
          id: 1,
          type: 'subscribe_events',
          event_type: 'state_changed'
        }))
      }
      
      if (msg.type === 'event' && msg.event.event_type === 'state_changed') {
        const entityId = msg.event.data.entity_id
        const newState = msg.event.data.new_state
        entities.value[entityId] = newState
      }
    }

    socket.onclose = () => {
      console.log('WebSocket closed, reconnecting...')
      connected.value = false
      setTimeout(connectWebSocket, 5000)
    }

    ws.value = socket
  }

  async function toggleEntity(entityId: string) {
    const current = entities.value[entityId]?.state === 'on'
    const service = current ? 'turn_off' : 'turn_on'

    try {
      await fetch(`${HA_URL}/api/services/switch/${service}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HA_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ entity_id: entityId })
      })
    } catch (err) {
      console.error('Toggle error:', err)
    }
  }

  async function setBoilerTarget(temp: number) {
    try {
      await fetch(`${HA_URL}/api/services/climate/set_temperature`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HA_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          entity_id: 'climate.smarttherm_kotel',
          temperature: temp
        })
      })
    } catch (err) {
      console.error('Set target error:', err)
    }
  }

  function init() {
    fetchStates()
    connectWebSocket()
    setInterval(fetchStates, 30000) // Fallback polling
  }

  return {
    entities,
    connected,
    boiler,
    breaker,
    lights,
    toggleEntity,
    setBoilerTarget,
    init
  }
})
