<template>
  <div class="space-y-6 animate-fade-in">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="font-display text-2xl font-bold text-white">Riwayat Booking</h1>
        <p class="text-neutral-400 text-sm mt-1">Semua booking Anda ada di sini.</p>
      </div>
      <RouterLink to="/user/booking" class="btn-gold py-2.5">+ Booking Baru</RouterLink>
    </div>

    <!-- Filter -->
    <div class="flex flex-wrap gap-2">
      <button v-for="f in filters" :key="f.value" @click="activeFilter = f.value"
        class="px-4 py-1.5 rounded-full text-sm border transition-all"
        :class="activeFilter === f.value ? 'bg-amber-600 border-amber-600 text-white' : 'border-neutral-700 text-neutral-400 hover:border-neutral-500'">
        {{ f.label }}
      </button>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="space-y-4">
      <div v-for="i in 4" :key="i" class="card-dark p-6 animate-pulse flex gap-4">
        <div class="w-14 h-14 bg-neutral-800 rounded-xl" />
        <div class="flex-1 space-y-2">
          <div class="h-4 bg-neutral-800 rounded w-1/2" />
          <div class="h-3 bg-neutral-800 rounded w-1/3" />
        </div>
      </div>
    </div>

    <div v-else-if="filteredBookings.length" class="space-y-4">
      <div v-for="b in filteredBookings" :key="b.id"
        class="card-dark hover:border-neutral-700 transition-all duration-200 overflow-hidden">
        <div class="p-6 flex flex-col md:flex-row md:items-center gap-4">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-900/40 to-neutral-900 border border-amber-900/30 flex items-center justify-center shrink-0 text-2xl">
            🎱
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 flex-wrap mb-1">
              <h3 class="text-white font-medium">{{ b.table_name }}</h3>
              <span class="badge-status capitalize text-xs" :class="typeClass(b.type)">{{ b.type }}</span>
            </div>
            <p class="text-neutral-400 text-sm">
              {{ formatDate(b.booking_date) }} · {{ b.start_time?.slice(0,5) }} – {{ b.end_time?.slice(0,5) }}
              ({{ b.duration_hours }} jam)
            </p>
            <p class="text-neutral-600 text-xs mt-1">Kode: {{ b.booking_code }}</p>
          </div>
          <div class="flex flex-col md:items-end gap-2 shrink-0">
            <div class="font-display text-lg font-bold text-white">{{ formatPrice(b.total_price) }}</div>
            <span class="badge-status" :class="statusClass(b.status)">{{ statusLabel(b.status) }}</span>
            <span v-if="b.payment_status" class="badge-status text-xs"
              :class="paymentStatusClass(b.payment_status)">
              Bayar: {{ paymentStatusLabel(b.payment_status) }}
            </span>
          </div>
        </div>
        <div class="border-t border-neutral-800 px-6 py-3 flex items-center justify-between bg-neutral-900/50">
          <span class="text-neutral-600 text-xs">{{ formatDateRelative(b.created_at) }}</span>
          <RouterLink :to="`/user/bookings/${b.id}`" class="text-amber-400 text-sm hover:text-amber-300 transition-colors">
            Lihat Detail →
          </RouterLink>
        </div>
      </div>
    </div>

    <div v-else class="card-dark p-16 text-center">
      <div class="text-4xl mb-4">🎱</div>
      <p class="text-neutral-400 mb-6">{{ activeFilter === 'all' ? 'Belum ada booking.' : 'Tidak ada booking dengan status ini.' }}</p>
      <RouterLink to="/user/booking" class="btn-gold py-2.5">Booking Sekarang</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'

const bookings = ref([])
const loading = ref(true)
const activeFilter = ref('all')

const filters = [
  { value: 'all', label: 'Semua' },
  { value: 'pending', label: 'Menunggu' },
  { value: 'confirmed', label: 'Dikonfirmasi' },
  { value: 'completed', label: 'Selesai' },
  { value: 'cancelled', label: 'Dibatalkan' },
]

const filteredBookings = computed(() => activeFilter.value === 'all' ? bookings.value : bookings.value.filter(b => b.status === activeFilter.value))

const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const formatDateRelative = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
const formatPrice = (p) => `Rp ${parseInt(p).toLocaleString('id-ID')}`
const statusLabel = (s) => ({ pending: 'Menunggu', confirmed: 'Dikonfirmasi', cancelled: 'Dibatalkan', completed: 'Selesai' }[s] || s)
const statusClass = (s) => ({ pending: 'bg-amber-900/30 text-amber-400', confirmed: 'bg-emerald-900/30 text-emerald-400', cancelled: 'bg-red-900/30 text-red-400', completed: 'bg-blue-900/30 text-blue-400' }[s] || '')
const typeClass = (t) => ({ standard: 'bg-neutral-800 text-neutral-400', vip: 'bg-amber-900/30 text-amber-400', tournament: 'bg-purple-900/30 text-purple-400' }[t] || '')
const paymentStatusLabel = (s) => ({ pending: 'Menunggu', verified: 'Terverifikasi', rejected: 'Ditolak' }[s] || s)
const paymentStatusClass = (s) => ({ pending: 'bg-amber-900/30 text-amber-400', verified: 'bg-emerald-900/30 text-emerald-400', rejected: 'bg-red-900/30 text-red-400' }[s] || '')

onMounted(async () => {
  try {
    const { data } = await api.get('/bookings/my')
    bookings.value = data.data
  } catch {} finally { loading.value = false }
})
</script>
