<script setup lang="ts">
import { computed } from 'vue'
import { useHAStore } from '../stores/ha'

const ha = useHAStore()

const BREAKER = 'switch.0x781c9dfffe2207d7'

const on = computed(() => ha.breaker.state)
const available = computed(() => ha.entities[BREAKER]?.state !== 'unavailable')

const headerIcon = computed(() => (available.value ? (on.value ? 'ok' : 'info') : 'off'))

const power = computed(() => fmtVal('sensor.0x781c9dfffe2207d7_power', 'W', 1))
const voltage = computed(() => fmtVal('sensor.0x781c9dfffe2207d7_voltage', 'V', 1))
const current = computed(() => fmtVal('sensor.0x781c9dfffe2207d7_current', 'A', 2))
const energy = computed(() => fmtVal('sensor.0x781c9dfffe2207d7_energy', 'kWh', 3))
const temperature = computed(() => fmtVal('sensor.0x781c9dfffe2207d7_temperature', '°C', 1))

function fmtVal(eid: string, unit: string, dec: number): string {
  const st = ha.entities[eid]?.state
  if (st === undefined || st === 'unavailable' || st === 'unknown') return '—'
  const v = parseFloat(st)
  return isNaN(v) ? '—' : v.toFixed(dec) + ' ' + unit
}

function toggle() {
  ha.toggleEntity(BREAKER)
}
</script>

<template>
  <div class="card">
    <div class="card-header">
      <div class="card-header-icon" :class="headerIcon">
        <i class="fas fa-bolt"></i>
      </div>
      <div class="card-header-text">
        <div class="card-title">Автомат (УЗМ)</div>
        <div class="card-sub">Zigbee · {{ available ? 'В сети' : 'Нет связи' }}</div>
      </div>
      <span class="badge" :class="available ? 'online' : 'offline'">{{ available ? 'В сети' : 'Нет связи' }}</span>
      <div class="toggle-track" :class="{ active: on }" @click="toggle">
        <div class="toggle-thumb"></div>
      </div>
    </div>
    <div class="stats-grid">
      <div class="stat-cell"><div class="stat-cell-val">{{ power }}</div><div class="stat-cell-lbl">Мощность</div></div>
      <div class="stat-cell"><div class="stat-cell-val">{{ voltage }}</div><div class="stat-cell-lbl">Напряжение</div></div>
      <div class="stat-cell"><div class="stat-cell-val">{{ current }}</div><div class="stat-cell-lbl">Ток</div></div>
    </div>
    <div class="stats-grid two-col">
      <div class="stat-cell"><div class="stat-cell-val">{{ energy }}</div><div class="stat-cell-lbl">Энергия</div></div>
      <div class="stat-cell"><div class="stat-cell-val">{{ temperature }}</div><div class="stat-cell-lbl">Температура</div></div>
    </div>
  </div>
</template>

<style scoped>
.card-header{display:flex;align-items:center;gap:10px;padding:14px 16px 10px}
.card-header-icon{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.card-header-icon.ok{background:#EEF6F2;color:var(--brand)}
.card-header-icon.info{background:#EFF6FF;color:#3B82F6}
.card-header-icon.off{background:#F0EEEA;color:#B8B2A8}
.card-header-text{flex:1;min-width:0}
.card-title{font-size:13px;font-weight:700;color:var(--ink)}
.card-sub{font-size:10px;color:#9CA3AF;margin-top:1px}
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:10px;font-size:9px;font-weight:700;flex-shrink:0}
.badge.online{background:#EEF6F2;color:var(--brand)}
.badge.offline{background:#FEF2F2;color:#DC2626}
.toggle-track{width:44px;height:25px;background:#E5E2DC;border-radius:13px;position:relative;cursor:pointer;transition:background .25s;flex-shrink:0}
.toggle-track.active{background:var(--brand)}
.toggle-thumb{width:21px;height:21px;background:#fff;border-radius:50%;position:absolute;top:2px;left:2px;transition:transform .25s cubic-bezier(.4,0,.2,1);box-shadow:0 1px 4px rgba(0,0,0,.15)}
.toggle-track.active .toggle-thumb{transform:translateX(19px)}
.stats-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:6px 16px 12px;border-top:1px solid #F0EEEA}
.stats-grid.two-col{border-top:none;padding-top:0;grid-template-columns:repeat(2,minmax(0,1fr))}
@media(max-width:400px){.stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.stat-cell{background:#FAF9F7;border-radius:10px;padding:8px 10px;text-align:center}
.stat-cell-val{font-size:14px;font-weight:800;color:var(--ink)}
.stat-cell-lbl{font-size:8px;color:#9CA3AF;text-transform:uppercase;letter-spacing:.04em;margin-top:2px}
</style>
