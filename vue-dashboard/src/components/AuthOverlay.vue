<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const login = ref('')
const password = ref('')
const error = ref('')

function handleLogin() {
  if (!auth.login(login.value, password.value)) {
    error.value = 'Неверный логин или пароль'
    setTimeout(() => error.value = '', 2000)
  }
}
</script>

<template>
  <div class="auth-overlay">
    <div class="auth-dialog">
      <div style="font-size:24px;font-weight:800;color:#1A1D21;margin-bottom:8px">Smart New Domik</div>
      <div style="font-size:12px;color:#6B7280;margin-bottom:24px">Введите данные для входа</div>
      <input v-model="login" type="text" placeholder="Логин" class="auth-input" @keydown.enter="handleLogin">
      <input v-model="password" type="password" placeholder="Пароль" class="auth-input" @keydown.enter="handleLogin">
      <button @click="handleLogin" class="auth-btn">Войти</button>
      <div v-if="error" class="auth-error">{{ error }}</div>
    </div>
  </div>
</template>

<style scoped>
.auth-overlay{position:fixed;top:0;left:0;right:0;bottom:0;background:#1A1D21;z-index:99999;display:flex;align-items:center;justify-content:center}
.auth-dialog{background:#fff;border-radius:16px;padding:40px;max-width:320px;width:90%;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.auth-input{width:100%;padding:12px;border:1px solid #E5E2DC;border-radius:8px;margin-bottom:12px;font-size:14px;box-sizing:border-box}
.auth-btn{width:100%;padding:12px;background:#2E8A68;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer}
.auth-error{color:#E07A5F;font-size:12px;margin-top:12px;text-align:center}
</style>
