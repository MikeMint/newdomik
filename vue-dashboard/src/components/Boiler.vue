<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useHAStore } from '../stores/ha'

const ha = useHAStore()

const b = computed(() => ha.boiler)
const pidOpen = ref(false)

// Optimistic target: sync from store (which follows the climate entity), update instantly on +/-.
const target = ref(b.value.target)
watch(
  () => b.value.target,
  (v) => { target.value = v }
)

const tempStr = computed(() => fmtPlain('sensor.smarttherm_temperatura_teplonositelia'))
const modStr = computed(() => fmtPlain('sensor.smarttherm_moduliatsiia'))
const errStr = computed(() => {
  const st = ha.entities['sensor.smarttherm_oshibki']?.state
  if (st === undefined || st === 'unknown' || st === 'unavailable' || st === '—' || st === 'нет') return 'Ошибок нет'
  return st
})

const pidValues = computed(() => ({
  dp: fmtPlain('sensor.smarttherm_dp'),
  di: fmtPlain('sensor.smarttherm_di'),
  dd: fmtPlain('sensor.smarttherm_dd'),
  u: fmtPlain('sensor.smarttherm_u'),
  u0: fmtPlain('sensor.smarttherm_u0'),
}))

function adj(delta: number) {
  const nt = Math.max(40, Math.min(80, target.value + delta))
  target.value = nt
  ha.setBoilerTarget(nt)
}

function fmtPlain(eid: string): string {
  const st = ha.entities[eid]?.state
  if (st === undefined || st === 'unavailable' || st === 'unknown') return '—'
  const v = parseFloat(st)
  return isNaN(v) ? '—' : v.toFixed(1)
}
</script>

<template>
  <div class="card">
    <div class="card-header">
      <div class="card-header-icon" :class="b.opentherm ? 'ok' : 'warn'">
        <i class="fas fa-temperature-half"></i>
      </div>
      <div class="card-header-text">
        <div class="card-title">SmartTherm · Котёл</div>
        <div class="card-sub">OpenTherm {{ b.opentherm ? 'Онлайн' : 'Ошибка' }} · Модуляция {{ modStr }}%</div>
      </div>
      <span class="badge" :class="b.opentherm ? 'online' : 'offline'">{{ b.opentherm ? 'Онлайн' : 'Офлайн' }}</span>
    </div>
    <div style="padding:0 16px 4px">
      <div class="boiler-stats-row">
        <div class="boiler-stat">
          <div class="boiler-stat-val supply">{{ tempStr !== '—' ? tempStr + '°' : '—' }}</div>
          <div class="boiler-stat-lbl">Теплоноситель</div>
        </div>
        <div class="boiler-stat">
          <div class="boiler-stat-val" :style="{ color: b.flame ? '#E07A5F' : '#6B7280', fontSize: '26px' }">{{ b.flame ? '🔥' : '○' }}</div>
          <div class="boiler-stat-lbl">Горелка</div>
        </div>
        <div class="boiler-stat">
          <div class="boiler-stat-val" :style="{ color: b.heating ? 'var(--brand)' : '#6B7280' }">{{ b.heating ? 'Вкл' : 'Выкл' }}</div>
          <div class="boiler-stat-lbl">Отопление</div>
        </div>
        <div class="boiler-stat">
          <div class="boiler-stat-val" style="color:var(--accent)">{{ modStr }}%</div>
          <div class="boiler-stat-lbl">Модуляция</div>
        </div>
      </div>
      <div class="boiler-ctrl">
        <div style="margin-right:auto">
          <div class="boiler-ctrl-lbl">Температура котла</div>
          <div class="boiler-ctrl-sub">SmartTherm v0.8.4</div>
        </div>
        <button @click="adj(-1)"><i class="fas fa-minus"></i></button>
        <span class="target-val">{{ target }}°</span>
        <button @click="adj(1)"><i class="fas fa-plus"></i></button>
        <span class="badge" :class="b.flame ? 'online' : 'warn'" style="margin-left:auto">{{ b.flame ? '🔥 Вкл' : 'Выкл' }}</span>
      </div>
      <div style="display:flex;gap:8px;padding:0 16px 6px">
        <span class="badge" :class="b.relay ? 'online' : ''" style="font-size:9px">Реле: {{ b.relay ? 'Вкл' : 'Выкл' }}</span>
        <span class="badge" :class="b.dhw ? 'online' : 'warn'" style="font-size:9px">ГВС: {{ b.dhw ? 'Активно' : 'Нет' }}</span>
      </div>
    </div>
    <div class="stats-grid single">
      <div class="stat-cell">
        <div class="stat-cell-val">{{ errStr }}</div>
        <div class="stat-cell-lbl">Ошибки</div>
      </div>
    </div>
    <div class="spark-section">
      <div class="spark-toggle" :class="{ open: pidOpen }" @click="pidOpen = !pidOpen">
        <i class="fas fa-chevron-down"></i>PID-регулятор
      </div>
      <div class="spark-charts" :class="{ open: pidOpen }">
        <div class="stats-grid pid-grid">
          <div class="stat-cell"><div class="stat-cell-val pid">{{ pidValues.dp }}</div><div class="stat-cell-lbl">dP</div></div>
          <div class="stat-cell"><div class="stat-cell-val pid">{{ pidValues.di }}</div><div class="stat-cell-lbl">dI</div></div>
          <div class="stat-cell"><div class="stat-cell-val pid">{{ pidValues.dd }}</div><div class="stat-cell-lbl">dD</div></div>
          <div class="stat-cell"><div class="stat-cell-val pid">{{ pidValues.u }}</div><div class="stat-cell-lbl">U</div></div>
          <div class="stat-cell"><div class="stat-cell-val pid">{{ pidValues.u0 }}</div><div class="stat-cell-lbl">U0</div></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-header{display:flex;align-items:center;gap:10px;padding:14px 16px 10px}
.card-header-icon{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.card-header-icon.ok{background:#EEF6F2;color:var(--brand)}
.card-header-icon.warn{background:#FFFBEB;color:#F59E0B}
.card-header-text{flex:1;min-width:0}
.card-title{font-size:13px;font-weight:700;color:var(--ink)}
.card-sub{font-size:10px;color:#9CA3AF;margin-top:1px}
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:10px;font-size:9px;font-weight:700;flex-shrink:0}
.badge.online{background:#EEF6F2;color:var(--brand)}
.badge.offline{background:#FEF2F2;color:#DC2626}
.badge.warn{background:#FFFBEB;color:#F59E0B}
.boiler-stats-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
@media(max-width:500px){.boiler-stats-row{grid-template-columns:repeat(2,minmax(0,1fr))}}
.boiler-stat{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:14px 10px;text-align:center;transition:all .2s}
.boiler-stat-val{font-size:26px;font-weight:800;line-height:1;color:var(--ink)}
.boiler-stat-val.supply{color:var(--accent)}
.boiler-stat-lbl{font-size:8px;color:#9CA3AF;margin-top:4px;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.boiler-ctrl{display:flex;align-items:center;justify-content:center;gap:12px;padding:14px 16px;background:linear-gradient(135deg,#EEF6F2,#E6F2EC);border:1px solid #C5E2D3;border-radius:14px;margin:0 0 12px}
.boiler-ctrl-lbl{font-size:12px;font-weight:700;color:var(--brand)}
.boiler-ctrl-sub{font-size:9px;color:#6B7280}
.boiler-ctrl button{width:36px;height:36px;border-radius:10px;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;transition:all .2s;background:#fff;color:var(--brand);box-shadow:0 2px 8px rgba(0,0,0,.06)}
.boiler-ctrl button:hover{background:var(--brand);color:#fff;box-shadow:0 4px 12px rgba(46,138,104,.25)}
.boiler-ctrl .target-val{font-size:28px;font-weight:800;width:60px;text-align:center;color:var(--ink)}
.stats-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:6px 16px 12px;border-top:1px solid #F0EEEA}
.stats-grid.single{grid-template-columns:1fr}
.stats-grid.pid-grid{grid-template-columns:repeat(5,minmax(0,1fr));border-top:1px solid var(--border)}
@media(max-width:400px){.stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.stat-cell{background:#FAF9F7;border-radius:10px;padding:8px 10px;text-align:center}
.stat-cell-val{font-size:14px;font-weight:800;color:var(--ink)}
.stat-cell-val.pid{font-size:13px}
.stat-cell-lbl{font-size:8px;color:#9CA3AF;text-transform:uppercase;letter-spacing:.04em;margin-top:2px}
.spark-section{border-top:none;padding:0 0 4px}
.spark-toggle{display:flex;align-items:center;gap:6px;cursor:pointer;font-size:11px;font-weight:600;color:var(--brand);padding:4px 16px 8px}
.spark-toggle i{transition:transform .3s;font-size:10px}
.spark-toggle.open i{transform:rotate(180deg)}
.spark-charts{display:none;padding:0 16px 12px}
.spark-charts.open{display:block}
</style>
