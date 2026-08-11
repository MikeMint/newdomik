<script setup lang="ts">
import { useHAStore } from '../stores/ha'
import { useAuthStore } from '../stores/auth'
import { computed } from 'vue'

const ha = useHAStore()
const auth = useAuthStore()
const clock = computed(() => new Date().toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' }))

setInterval(() => clock, 30000)
</script>

<template>
  <div class="topbar">
    <div class="topbar-left">
      <div class="topbar-logo"><i class="fas fa-house"></i></div>
      <div>
        <div class="topbar-title">Smart New Domik</div>
        <div style="font-size:8px;color:rgba(255,255,255,.3);font-weight:600;letter-spacing:2px">HOME ASSISTANT</div>
      </div>
    </div>
    <div class="topbar-right">
      <span class="topbar-status">
        <span class="topbar-dot" :class="ha.connected ? 'online' : 'offline'"></span>
        {{ ha.connected ? 'Online' : 'Offline' }}
      </span>
      <span class="topbar-time">{{ clock }}</span>
      <button class="logout-btn" @click="auth.logout" title="Выйти">
        <i class="fas fa-sign-out-alt"></i>
      </button>
    </div>
  </div>
</template>

<style scoped>
.topbar{background:linear-gradient(160deg,#0D1114,#181D23,#1F262E);color:#fff;padding:8px 20px;display:flex;align-items:center;justify-content:space-between}
.topbar-left,.topbar-right{display:flex;align-items:center;gap:10px}
.topbar-logo{width:32px;height:32px;border-radius:9px;background:var(--brand);display:flex;align-items:center;justify-content:center}
.topbar-title{font-size:15px;font-weight:800;line-height:1.1}
.topbar-status{font-size:10px;color:rgba(255,255,255,.5)}
.topbar-dot{width:7px;height:7px;border-radius:50%;display:inline-block;margin-right:4px}
.topbar-dot.online{background:#4FA882}
.topbar-dot.offline{background:#E07A5F}
.topbar-time{font-variant-numeric:tabular-nums;font-size:11px;color:rgba(255,255,255,.5)}
.logout-btn{background:none;border:1px solid rgba(255,255,255,.2);color:rgba(255,255,255,.7);border-radius:6px;padding:4px 8px;font-size:11px;cursor:pointer}
</style>
