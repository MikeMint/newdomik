<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useHAStore } from '../stores/ha'

const ha = useHAStore()
const greeting = computed(() => ha.entities['sun.sun']?.state === 'above_horizon' ? 'Добрый день' : 'Добрый вечер')
const outdoorTemp = ref('+5°')
let timer: any = null

async function fetchWeather() {
  try {
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=55.09&longitude=36.61&current=temperature_2m')
    const d = await r.json()
    if (d.current) {
      const t = Math.round(d.current.temperature_2m)
      outdoorTemp.value = (t > 0 ? '+' : '') + t + '°'
    }
  } catch(e) {}
}

onMounted(() => { fetchWeather(); timer = setInterval(fetchWeather, 300000) })
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <div class="card hero">
    <div class="hero-inner">
      <div class="hero-left">
        <div class="hero-greeting">{{ greeting }}, Домик</div>
        <div class="hero-title">{{ ha.connected ? 'Система работает' : 'Часть устройств offline' }}</div>
        <div class="hero-temps">
          <div class="hero-temp"><div class="hero-temp-val indoor">22°</div><div class="hero-temp-lbl">Дома</div></div>
          <div class="hero-temp"><div class="hero-temp-val outdoor">{{ outdoorTemp }}</div><div class="hero-temp-lbl">Улица</div></div>
          <div class="hero-temp"><div class="hero-temp-val boiler">{{ ha.boiler.temperature ? ha.boiler.temperature.toFixed(0) + '°' : '—°' }}</div><div class="hero-temp-lbl">Котельная</div></div>
        </div>
      </div>
      <div class="hero-right">
        <div class="hscene"><div class="hscene-ico"><i class="fas fa-door-open"></i></div><div class="hscene-lbl">Ухожу</div></div>
        <div class="hscene"><div class="hscene-ico"><i class="fas fa-house"></i></div><div class="hscene-lbl">Я дома</div></div>
        <div class="hscene"><div class="hscene-ico"><i class="fas fa-moon"></i></div><div class="hscene-lbl">Ночь</div></div>
        <div class="hscene"><div class="hscene-ico"><i class="fas fa-champagne-glasses"></i></div><div class="hscene-lbl">Гости</div></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero{background:linear-gradient(160deg,#0D1114,#181D23,#1F262E);color:#fff;border:1px solid rgba(255,255,255,.05)}
.hero-inner{display:flex;justify-content:space-between;padding:18px}
.hero-greeting{font-size:11px;color:rgba(255,255,255,.4)}
.hero-title{font-size:20px;font-weight:800;margin:2px 0 12px}
.hero-temps{display:flex;gap:18px}
.hero-temp{text-align:center}
.hero-temp-val{font-size:24px;font-weight:700}
.hero-temp-val.indoor{color:#fff}
.hero-temp-val.outdoor{color:var(--coral)}
.hero-temp-val.boiler{color:var(--coral)}
.hero-temp-lbl{font-size:9px;color:rgba(255,255,255,.25);text-transform:uppercase;margin-top:2px}
.hero-right{display:flex;align-items:center;gap:4px}
.hscene{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);cursor:pointer;transition:all .2s;min-width:56px;user-select:none}
.hscene:hover{border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.08)}
.hscene-ico{font-size:13px;color:rgba(255,255,255,.35)}
.hscene:hover .hscene-ico{color:var(--brand)}
.hscene-lbl{font-size:8px;color:rgba(255,255,255,.3);font-weight:500;text-align:center;line-height:1.2}
</style>
