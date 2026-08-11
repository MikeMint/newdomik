<script setup lang="ts">
import { computed } from 'vue'
import { useHAStore } from '../stores/ha'

const ha = useHAStore()

const SW_LEFT = 'switch.0xa4c13882b2079b75_left'
const SW_RIGHT = 'switch.0xa4c13882b2079b75_right'

const available = computed(() => ha.entities[SW_LEFT]?.state !== 'unavailable')

const rows = computed(() => [
  { id: SW_LEFT, name: 'Ванная', on: ha.lights.left },
  { id: SW_RIGHT, name: 'Не используется', on: ha.lights.right },
])

function toggle(id: string) {
  ha.toggleEntity(id)
}
</script>

<template>
  <div class="card">
    <div class="card-header">
      <div class="card-header-icon" :class="available ? 'ok' : 'off'">
        <i class="fas fa-lightbulb"></i>
      </div>
      <div class="card-header-text">
        <div class="card-title">Выключатель света</div>
        <div class="card-sub">2-канальный Zigbee · {{ available ? 'В сети' : 'Нет связи' }}</div>
      </div>
      <span class="badge" :class="available ? 'online' : 'offline'">{{ available ? 'В сети' : 'Нет связи' }}</span>
    </div>
    <div v-for="row in rows" :key="row.id" class="dev-row">
      <div style="flex:1;min-width:0">
        <div class="dev-row-name">{{ row.name }}</div>
        <div class="dev-row-sub"></div>
      </div>
      <div class="toggle-track" :class="{ active: row.on }" @click="toggle(row.id)">
        <div class="toggle-thumb"></div>
      </div>
      <span class="toggle-lbl" :class="{ on: row.on }">{{ row.on ? 'ON' : 'OFF' }}</span>
    </div>
  </div>
</template>

<style scoped>
.card-header{display:flex;align-items:center;gap:10px;padding:14px 16px 10px}
.card-header-icon{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.card-header-icon.ok{background:#EEF6F2;color:var(--brand)}
.card-header-icon.off{background:#F0EEEA;color:#B8B2A8}
.card-header-text{flex:1;min-width:0}
.card-title{font-size:13px;font-weight:700;color:var(--ink)}
.card-sub{font-size:10px;color:#9CA3AF;margin-top:1px}
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:10px;font-size:9px;font-weight:700;flex-shrink:0}
.badge.online{background:#EEF6F2;color:var(--brand)}
.badge.offline{background:#FEF2F2;color:#DC2626}
.dev-row{display:flex;align-items:center;gap:12px;padding:10px 16px;border-top:1px solid #F0EEEA;min-height:52px}
.dev-row:hover{background:#FAF9F7}
.dev-row-name{font-size:12px;font-weight:600;line-height:1.3;color:var(--ink)}
.dev-row-sub{font-size:10px;color:#9CA3AF}
.toggle-track{width:44px;height:25px;background:#E5E2DC;border-radius:13px;position:relative;cursor:pointer;transition:background .25s;flex-shrink:0}
.toggle-track.active{background:var(--brand)}
.toggle-thumb{width:21px;height:21px;background:#fff;border-radius:50%;position:absolute;top:2px;left:2px;transition:transform .25s cubic-bezier(.4,0,.2,1);box-shadow:0 1px 4px rgba(0,0,0,.15)}
.toggle-track.active .toggle-thumb{transform:translateX(19px)}
.toggle-lbl{font-size:11px;font-weight:600;width:24px;text-align:right;color:#9CA3AF}
.toggle-lbl.on{color:var(--brand)}
</style>
