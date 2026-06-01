<template>
  <div class="min-h-screen bg-neutral-950 flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col fixed h-full z-40 transition-transform duration-300"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'">
      <!-- Logo -->
      <div class="p-6 border-b border-neutral-800">
        <RouterLink to="/" class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center">
            <span class="text-white font-display font-bold text-sm">A</span>
          </div>
          <span class="font-display text-lg font-bold text-white">Aeterna <span class="gold-text">Pool</span></span>
        </RouterLink>
      </div>

      <!-- User info -->
      <div class="px-6 py-4 border-b border-neutral-800">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
            <span class="text-white font-medium text-sm">{{ auth.user?.name?.charAt(0)?.toUpperCase() }}</span>
          </div>
          <div>
            <p class="text-sm font-medium text-white truncate max-w-28">{{ auth.user?.name }}</p>
            <p class="text-xs text-neutral-500">Member</p>
          </div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to"
          @click="sidebarOpen = false"
          class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body text-neutral-400 hover:text-white hover:bg-white/5 transition-all"
          active-class="text-amber-400 bg-amber-900/20 border border-amber-900/40">
          <component :is="item.icon" class="w-4 h-4 shrink-0" />
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="p-4 border-t border-neutral-800">
        <button @click="handleLogout"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-neutral-400 hover:text-red-400 hover:bg-red-900/10 transition-all">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          Keluar
        </button>
      </div>
    </aside>

    <!-- Overlay -->
    <div v-show="sidebarOpen" @click="sidebarOpen = false" class="fixed inset-0 bg-black/60 z-30 md:hidden" />

    <!-- Main content -->
    <div class="flex-1 md:ml-64">
      <!-- Top bar -->
      <header class="bg-neutral-900/80 backdrop-blur border-b border-neutral-800 px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
        <button @click="sidebarOpen = true" class="md:hidden p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <div class="hidden md:block">
          <h1 class="text-white font-display font-semibold">Member Area</h1>
        </div>
        <RouterLink to="/user/booking" class="btn-gold py-2 text-sm">
          + Booking Sekarang
        </RouterLink>
      </header>

      <main class="p-4 md:p-8">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, h } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const sidebarOpen = ref(false)

const Icon = (paths) => ({ render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', class: 'w-4 h-4' }, paths.map(d => h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d }))) })

const navItems = [
  { to: '/user/dashboard', label: 'Dashboard', icon: Icon(['M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6']) },
  { to: '/user/booking', label: 'Booking Meja', icon: Icon(['M12 4v16m8-8H4']) },
  { to: '/user/bookings', label: 'Riwayat Booking', icon: Icon(['M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2']) },
  { to: '/user/profile', label: 'Profil Saya', icon: Icon(['M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z']) },
]

const handleLogout = () => { auth.logout(); router.push('/') }
</script>
