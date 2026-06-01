<template>
  <div class="space-y-8 animate-fade-in">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Dashboard</h1>
      <p class="text-neutral-400 text-sm mt-1">Ringkasan aktivitas Aeterna Pool.</p>
    </div>

    <!-- Stats grid -->
    <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div v-for="i in 8" :key="i" class="card-dark p-5 animate-pulse h-24" />
    </div>
    <template v-else>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="stat in statCards" :key="stat.label" class="card-dark p-5 hover:border-neutral-700 transition-all">
          <div class="flex items-start justify-between mb-3">
            <p class="text-neutral-500 text-xs">{{ stat.label }}</p>
            <div class="w-8 h-8 rounded-lg flex items-center justify-center text-lg" :class="stat.bg">{{ stat.icon }}</div>
          </div>
          <div class="font-display text-2xl font-bold text-white">{{ stat.value }}</div>
          <p v-if="stat.sub" class="text-neutral-600 text-xs mt-1">{{ stat.sub }}</p>
        </div>
      </div>

      <!-- Revenue & Recent -->
      <div class="grid md:grid-cols-2 gap-6">
        <!-- Monthly Revenue -->
        <div class="card-dark p-6">
          <h2 class="font-display text-lg font-bold text-white mb-6">Pendapatan 6 Bulan</h2>
          <div class="space-y-3">
            <div v-for="m in (stats?.monthly_revenue || []).slice(0,6)" :key="m.month" class="flex items-center gap-3">
              <div class="text-neutral-500 text-xs w-20 shrink-0">{{ formatMonth(m.month) }}</div>
              <div class="flex-1 bg-neutral-800 rounded-full h-2 overflow-hidden">
                <div class="h-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 transition-all duration-500"
                  :style="`width: ${maxRevenue ? (m.revenue / maxRevenue * 100) : 0}%`" />
              </div>
              <div class="text-white text-xs w-24 text-right shrink-0">{{ formatPriceShort(m.revenue) }}</div>
            </div>
          </div>
        </div>

        <!-- Recent Bookings -->
        <div class="card-dark p-6">
          <div class="flex items-center justify-between mb-6">
            <h2 class="font-display text-lg font-bold text-white">Booking Terbaru</h2>
            <RouterLink to="/admin/bookings" class="text-amber-400 text-sm hover:text-amber-300">Lihat Semua →</RouterLink>
          </div>
          <div class="space-y-4">
            <div v-for="b in (stats?.recent_bookings || [])" :key="b.booking_code"
              class="flex items-center gap-3 p-3 rounded-xl bg-neutral-800/50">
              <div class="w-9 h-9 rounded-xl bg-amber-900/30 flex items-center justify-center text-lg shrink-0">🎱</div>
              <div class="flex-1 min-w-0">
                <p class="text-white text-sm font-medium truncate">{{ b.user_name }}</p>
                <p class="text-neutral-500 text-xs">{{ b.table_name }} · {{ formatDate(b.booking_date) }}</p>
              </div>
              <span class="badge-status text-xs" :class="statusClass(b.status)">{{ statusLabel(b.status) }}</span>
            </div>
            <div v-if="!stats?.recent_bookings?.length" class="text-neutral-500 text-sm text-center py-4">Belum ada booking</div>
          </div>
        </div>
      </div>

      <!-- Pending payments alert -->
      <div v-if="stats?.pending_payments > 0" class="card-dark p-5 border-amber-900/50 bg-amber-900/10">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-900/40 flex items-center justify-center text-xl">💳</div>
            <div>
              <p class="text-white font-medium">{{ stats.pending_payments }} Pembayaran Menunggu Verifikasi</p>
              <p class="text-neutral-400 text-sm">Segera verifikasi untuk konfirmasi booking pelanggan.</p>
            </div>
          </div>
          <RouterLink to="/admin/payments" class="btn-gold py-2 text-sm">Verifikasi Sekarang</RouterLink>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'

const stats = ref(null)
const loading = ref(true)

const statCards = computed(() => {
  if (!stats.value) return []
  return [
    { label: 'Total Pengguna', value: stats.value.total_users, icon: '👥', bg: 'bg-blue-900/30' },
    { label: 'Total Meja', value: stats.value.total_tables, icon: '🎱', bg: 'bg-emerald-900/30' },
    { label: 'Total Booking', value: stats.value.total_bookings, icon: '📋', bg: 'bg-purple-900/30' },
    { label: 'Booking Pending', value: stats.value.pending_bookings, icon: '⏳', bg: 'bg-amber-900/30' },
    { label: 'Booking Confirmed', value: stats.value.confirmed_bookings, icon: '✅', bg: 'bg-emerald-900/30' },
    { label: 'Bayar Pending', value: stats.value.pending_payments, icon: '💳', bg: 'bg-amber-900/30' },
    { label: 'Total Pendapatan', value: formatPriceShort(stats.value.total_revenue), icon: '💰', bg: 'bg-gold/20' },
    { label: 'Status', value: 'Aktif', icon: '🟢', bg: 'bg-emerald-900/30' },
  ]
})

const maxRevenue = computed(() => {
  if (!stats.value?.monthly_revenue?.length) return 0
  return Math.max(...stats.value.monthly_revenue.map(m => parseFloat(m.revenue)))
})

const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
const formatMonth = (m) => new Date(m + '-01').toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })
const formatPriceShort = (p) => {
  if (!p) return 'Rp 0'
  const n = parseInt(p)
  if (n >= 1e6) return `Rp ${(n / 1e6).toFixed(1)}jt`
  if (n >= 1e3) return `Rp ${(n / 1e3).toFixed(0)}rb`
  return `Rp ${n.toLocaleString('id-ID')}`
}
const statusLabel = (s) => ({ pending: 'Pending', confirmed: 'Confirmed', cancelled: 'Cancelled', completed: 'Completed' }[s] || s)
const statusClass = (s) => ({ pending: 'bg-amber-900/30 text-amber-400', confirmed: 'bg-emerald-900/30 text-emerald-400', cancelled: 'bg-red-900/30 text-red-400', completed: 'bg-blue-900/30 text-blue-400' }[s] || '')

onMounted(async () => {
  try {
    const { data } = await api.get('/dashboard/stats')
    stats.value = data.data
  } catch {} finally { loading.value = false }
})
</script>
