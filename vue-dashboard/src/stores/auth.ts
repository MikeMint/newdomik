import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const KEY = 'domik_auth_v2'
  const isAuthorized = ref(localStorage.getItem(KEY) === '1')

  function login(login: string, password: string): boolean {
    if (login === 'NewDomik' && password === 'SmartDomik') {
      localStorage.setItem(KEY, '1')
      isAuthorized.value = true
      return true
    }
    return false
  }

  function logout() {
    localStorage.removeItem(KEY)
    isAuthorized.value = false
  }

  return { isAuthorized, login, logout }
})
