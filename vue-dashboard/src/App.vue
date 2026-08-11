<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'
import { useHAStore } from './stores/ha'
import TopBar from './components/TopBar.vue'
import Hero from './components/Hero.vue'
import SafetyGrid from './components/SafetyGrid.vue'
import LightSwitch from './components/LightSwitch.vue'
import Breaker from './components/Breaker.vue'
import Boiler from './components/Boiler.vue'
import Cameras from './components/Cameras.vue'
import SunCard from './components/SunCard.vue'
import AuthOverlay from './components/AuthOverlay.vue'

const auth = useAuthStore()
const ha = useHAStore()

onMounted(() => {
  if (auth.isAuthorized) ha.init()
})
</script>

<template>
  <AuthOverlay v-if="!auth.isAuthorized" />
  <div v-else class="dashboard">
    <TopBar />
    <main class="main">
      <Hero />
      <div class="sec-label">Безопасность</div>
      <SafetyGrid />
      <div class="sec-label" style="margin-top:2px">Устройства</div>
      <LightSwitch />
      <Breaker />
      <div class="sec-label" style="margin-top:6px">Отопление</div>
      <Boiler />
      <div class="sec-label" style="margin-top:6px">Камеры</div>
      <Cameras />
      <div class="sec-label" style="margin-top:6px">Система</div>
      <SunCard />
    </main>
  </div>
</template>
