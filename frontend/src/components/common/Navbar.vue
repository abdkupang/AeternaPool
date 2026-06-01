<template>
  <nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 shadow-xl' : 'bg-transparent'">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center shadow-lg">
            <span class="text-white font-display font-bold text-base">A</span>
          </div>
          <span class="font-display text-xl font-bold text-white">Aeterna <span class="gold-text">Pool</span></span>
        </RouterLink>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-1">
          <RouterLink v-for="link in navLinks" :key="link.to" :to="link.to"
            class="px-4 py-2 rounded-lg text-sm font-body text-neutral-400 hover:text-white hover:bg-white/5 transition-all duration-200"
            active-class="text-amber-400 bg-amber-900/20">
            {{ link.label }}
          </RouterLink>
        </div>

        <!-- Auth buttons -->
        <div class="hidden md:flex items-center gap-3">
          <template v-if="auth.isAuthenticated">
            <RouterLink :to="auth.isAdmin ? '/admin/dashboard' : '/user/dashboard'" class="btn-ghost text-sm">
              {{ auth.user?.name?.split(' ')[0] }}
            </RouterLink>
            <button @click="handleLogout" class="btn-outline-gold text-sm py-2">Keluar</button>
          </template>
          <template v-else>
            <RouterLink to="/login" class="btn-ghost">Masuk</RouterLink>
            <RouterLink to="/register" class="btn-gold py-2 text-sm">Daftar Sekarang</RouterLink>
          </template>
        </div>

        <!-- Mobile menu button -->
        <button @click="mobileOpen = !mobileOpen" class="md:hidden p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!mobileOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <div v-show="mobileOpen" class="md:hidden pb-4 border-t border-neutral-800 mt-2 animate-slide-up">
        <div class="flex flex-col gap-1 pt-3">
          <RouterLink v-for="link in navLinks" :key="link.to" :to="link.to"
            @click="mobileOpen = false"
            class="px-4 py-3 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/5 transition-all"
            active-class="text-amber-400 bg-amber-900/20">
            {{ link.label }}
          </RouterLink>
          <div class="flex gap-2 mt-3 px-2">
            <template v-if="auth.isAuthenticated">
              <RouterLink :to="auth.isAdmin ? '/admin/dashboard' : '/user/dashboard'"
                @click="mobileOpen = false" class="btn-outline-gold flex-1 py-2 text-sm">
                Dashboard
              </RouterLink>
              <button @click="handleLogout" class="btn-gold flex-1 py-2 text-sm">Keluar</button>
            </template>
            <template v-else>
              <RouterLink to="/login" @click="mobileOpen = false" class="btn-outline-gold flex-1 py-2 text-sm">Masuk</RouterLink>
              <RouterLink to="/register" @click="mobileOpen = false" class="btn-gold flex-1 py-2 text-sm">Daftar</RouterLink>
            </template>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const scrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/tables', label: 'Meja' },
  { to: '/pricing', label: 'Harga' },
  { to: '/about', label: 'Tentang' },
  { to: '/contact', label: 'Kontak' },
]

const handleScroll = () => { scrolled.value = window.scrollY > 50 }
onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

const handleLogout = () => {
  auth.logout()
  router.push('/')
}
</script>
