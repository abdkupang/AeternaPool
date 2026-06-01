<template>
  <div class="space-y-8 animate-fade-in">
    <!-- Welcome -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="font-display text-2xl font-bold text-white">Halo, {{ auth.user?.name?.split(' ')[0] }}! 👋</h1>
        <p class="text-neutral-400 text-sm mt-1">Selamat datang di member area Aeterna Pool.</p>
      </div>
      <RouterLink to="/user/booking" class="btn-gold py-2.5">
        + Booking Sekarang
      </RouterLink>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div v-for="stat in stats" :key="stat.label" class="card-dark p-5">
        <p class="text-neutral-500 text-xs mb-2">{{ stat.label }}</p>
        <div class="font-display text-2xl font-bold text-white">{{ stat.value }}</div>
      </div>
    </div>

    <!-- Recent Bookings -->
    <div class="card-dark">
      <div class="flex items-center justify-between p-6 border-b border-neutral-800">
        <h2 class="font-display text-lg font-bold text-white">Booking Terbaru</h2>
        <RouterLink to="/user/bookings" class="text-amber-400 text-sm hover:text-amber-300">Lihat Semua →</RouterLink>
      </div>
      <div v-if="loadingBookings" class="p-6 space-y-4">
        <div v-for="i in 3" :key="i" class="animate-pulse flex gap-4">
          <div class="w-12 h-12 bg-neutral-800 rounded-xl" />
          <div class="flex-1 space-y-2">
            <div class="h-4 bg-neutral-800 rounded w-1/2" />
            <div class="h-3 bg-neutral-800 rounded w-1/3" />
          </div>
        </div>
      </div>
      <div v-else-if="bookings.length" class="divide-y divide-neutral-800">
        <div v-for="b in bookings.slice(0,5)" :key="b.id"
          class="p-6 flex items-center gap-4 hover:bg-white/2 transition-colors">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-900/40 to-neutral-900 border border-amber-900/30 flex items-center justify-center shrink-0">
            <span class="text-xl">🎱</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-white font-medium text-sm truncate">{{ b.table_name }}</p>
            <p class="text-neutral-500 text-xs">{{ formatDate(b.booking_date) }} · {{ formatTime(b.start_time) }} – {{ formatTime(b.end_time) }}</p>
          </div>
          <div class="text-right shrink-0">
            <div class="text-sm font-medium text-white">{{ formatPrice(b.total_price) }}</div>
            <span class="badge-status text-xs mt-1" :class="statusClass(b.status)">{{ statusLabel(b.status) }}</span>
          </div>
        </div>
      </div>
      <div v-else class="p-12 text-center text-neutral-500">
        <p class="mb-4">Belum ada booking.</p>
        <RouterLink to="/user/booking" class="btn-gold py-2 text-sm">Booking Pertama Anda</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'

const auth = useAuthStore()
const bookings = ref([])
const loadingBookings = ref(true)

const stats = computed(() => {
  const total = bookings.value.length
  const confirmed = bookings.value.filter(b => b.status === 'confirmed').length
  const pending = bookings.value.filter(b => b.status === 'pending').length
  const completed = bookings.value.filter(b => b.status === 'completed').length
  return [
    { label: 'Total Booking', value: total },
    { label: 'Dikonfirmasi', value: confirmed },
    { label: 'Menunggu', value: pending },
    { label: 'Selesai', value: completed },
  ]
})

const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
const formatTime = (t) => t?.slice(0, 5)
const formatPrice = (p) => `Rp ${parseInt(p).toLocaleString('id-ID')}`
const statusLabel = (s) => ({ pending: 'Menunggu', confirmed: 'Dikonfirmasi', cancelled: 'Dibatalkan', completed: 'Selesai' }[s] || s)
const statusClass = (s) => ({
  pending: 'bg-amber-900/30 text-amber-400',
  confirmed: 'bg-emerald-900/30 text-emerald-400',
  cancelled: 'bg-red-900/30 text-red-400',
  completed: 'bg-blue-900/30 text-blue-400',
}[s] || '')

onMounted(async () => {
  try {
    const { data } = await api.get('/bookings/my')
    bookings.value = data.data
  } catch {} finally { loadingBookings.value = false }
})
</script>
