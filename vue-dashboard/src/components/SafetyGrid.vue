<script setup lang="ts">
const items = [
  { icon: 'fa-droplet', name: 'Протечка', status: 'Сухо', ok: true },
  { icon: 'fa-fire', name: 'Дым', status: 'Норма', ok: true },
  { icon: 'fa-wind', name: 'Газ', status: 'Норма', ok: true },
  { icon: 'fa-door-closed', name: 'Дверь', status: 'Закрыта', ok: true },
]
</script>

<template>
  <div class="safety-grid">
    <div v-for="item in items" :key="item.name" class="safety-item">
      <div class="safety-dot" :class="item.ok ? 'ok' : ''"></div>
      <i :class="`fas ${item.icon} safety-icon`"></i>
      <div class="safety-name">{{ item.name }}</div>
      <div class="safety-st">{{ item.status }}</div>
    </div>
  </div>
</template>

<style scoped>
.safety-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
@media(max-width:560px){.safety-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.safety-item{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px 12px;background:var(--card);border:1px solid var(--border);border-radius:12px;text-align:center;transition:all .2s}
.safety-dot{width:10px;height:10px;border-radius:50%}
.safety-dot.ok{background:var(--brand);box-shadow:0 0 6px rgba(46,138,104,.4)}
.safety-icon{font-size:18px;color:#6B7280}
.safety-name{font-size:11px;font-weight:600;color:var(--ink)}
.safety-st{font-size:10px;color:var(--brand);font-weight:500}
</style>
