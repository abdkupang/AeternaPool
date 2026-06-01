<template>
  <div class="min-h-screen bg-neutral-950 flex">
    <aside class="w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col fixed h-full z-40 transition-transform duration-300"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'">
      <div class="p-6 border-b border-neutral-800">
        <RouterLink to="/" class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center">
            <span class="text-white font-display font-bold text-sm">A</span>
          </div>
          <div>
            <span class="font-display text-lg font-bold text-white block">Aeterna</span>
            <span class="text-xs text-amber-500 -mt-1 block">Admin Panel</span>
          </div>
        </RouterLink>
      </div>

      <div class="px-6 py-4 border-b border-neutral-800">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
            <span class="text-white font-medium text-sm">{{ auth.user?.name?.charAt(0)?.toUpperCase() }}</span>
          </div>
          <div>
            <p class="text-sm font-medium text-white truncate max-w-28">{{ auth.user?.name }}</p>
            <p class="text-xs text-amber-500">Administrator</p>
          </div>
        </div>
      </div>

      <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
        <p class="text-xs text-neutral-600 uppercase tracking-widest px-4 pt-2 pb-1">Menu Utama</p>
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to"
          @click="sidebarOpen = false"
          class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body text-neutral-400 hover:text-white hover:bg-white/5 transition-all"
          active-class="text-amber-400 bg-amber-900/20 border border-amber-900/40">
          <span v-html="item.icon" class="w-4 h-4 shrink-0 [&>svg]:w-4 [&>svg]:h-4" />
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="p-4 border-t border-neutral-800 space-y-2">
        <RouterLink to="/" class="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-neutral-400 hover:text-white hover:bg-white/5 transition-all">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          Lihat Website
        </RouterLink>
        <button @click="handleLogout" class="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-neutral-400 hover:text-red-400 hover:bg-red-900/10 transition-all">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          Keluar
        </button>
      </div>
    </aside>

    <div v-show="sidebarOpen" @click="sidebarOpen = false" class="fixed inset-0 bg-black/60 z-30 md:hidden" />

    <div class="flex-1 md:ml-64">
      <header class="bg-neutral-900/80 backdrop-blur border-b border-neutral-800 px-4 md:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
        <button @click="sidebarOpen = true" class="md:hidden p-2 rounded-lg text-neutral-400 hover:text-white">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <div class="hidden md:block">
          <h1 class="text-white font-display font-semibold text-lg">Admin Dashboard</h1>
          <p class="text-neutral-500 text-xs">Aeterna Pool Management System</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-sm text-neutral-400">{{ new Date().toLocaleDateString('id-ID', { weekday:'long', day:'numeric', month:'long' }) }}</span>
        </div>
      </header>
      <main class="p-4 md:p-8">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const sidebarOpen = ref(false)

const navItems = [
  {
    to: '/admin/dashboard', label: 'Dashboard',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>'
  },
  {
    to: '/admin/tables', label: 'Manajemen Meja',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>'
  },
  {
    to: '/admin/bookings', label: 'Manajemen Booking',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    to: '/admin/payments', label: 'Manajemen Pembayaran',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>'
  },
  {
    to: '/admin/users', label: 'Manajemen User',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>'
  },
]

const handleLogout = () => { auth.logout(); router.push('/') }
</script>
