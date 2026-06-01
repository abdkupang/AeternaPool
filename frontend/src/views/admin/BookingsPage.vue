<template>
  <div class="space-y-6 animate-fade-in">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Manajemen Booking</h1>
      <p class="text-neutral-400 text-sm mt-1">Kelola semua booking pelanggan.</p>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap gap-3 items-center">
      <div class="flex flex-wrap gap-2">
        <button v-for="f in filters" :key="f.value" @click="activeFilter = f.value; loadBookings()"
          class="px-4 py-1.5 rounded-full text-sm border transition-all"
          :class="activeFilter === f.value ? 'bg-amber-600 border-amber-600 text-white' : 'border-neutral-700 text-neutral-400 hover:border-neutral-500'">
          {{ f.label }}
        </button>
      </div>
      <input v-model="dateFilter" type="date" class="input-dark w-auto py-1.5 text-sm" @change="loadBookings()" placeholder="Filter tanggal" />
    </div>

    <!-- Table -->
    <div class="card-dark overflow-hidden">
      <div v-if="loading" class="p-6 space-y-3">
        <div v-for="i in 5" :key="i" class="animate-pulse h-16 bg-neutral-800 rounded-xl" />
      </div>
      <div v-else-if="bookings.length" class="overflow-x-auto">
        <table class="w-full">
          <thead class="border-b border-neutral-800">
            <tr>
              <th v-for="h in headers" :key="h" class="px-4 py-3 text-left text-xs text-neutral-500 font-medium">{{ h }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-neutral-800">
            <tr v-for="b in bookings" :key="b.id" class="hover:bg-white/2 transition-colors">
              <td class="px-4 py-4">
                <p class="text-white text-sm font-medium">{{ b.booking_code }}</p>
                <p class="text-neutral-500 text-xs">{{ formatDateShort(b.created_at) }}</p>
              </td>
              <td class="px-4 py-4">
                <p class="text-white text-sm">{{ b.user_name }}</p>
                <p class="text-neutral-500 text-xs">{{ b.user_email }}</p>
              </td>
              <td class="px-4 py-4">
                <p class="text-white text-sm">{{ b.table_name }}</p>
                <p class="text-neutral-500 text-xs">{{ b.table_number }}</p>
              </td>
              <td class="px-4 py-4">
                <p class="text-white text-sm">{{ formatDate(b.booking_date) }}</p>
                <p class="text-neutral-500 text-xs">{{ b.start_time?.slice(0,5) }} – {{ b.end_time?.slice(0,5) }}</p>
              </td>
              <td class="px-4 py-4 text-white text-sm font-medium">{{ formatPrice(b.total_price) }}</td>
              <td class="px-4 py-4">
                <span class="badge-status text-xs" :class="statusClass(b.status)">{{ statusLabel(b.status) }}</span>
              </td>
              <td class="px-4 py-4">
                <span class="badge-status text-xs" :class="paymentStatusClass(b.payment_status)">
                  {{ paymentStatusLabel(b.payment_status) }}
                </span>
              </td>
              <td class="px-4 py-4">
                <div class="flex gap-2">
                  <button v-if="b.status === 'pending'" @click="confirmBooking(b)"
                    class="px-3 py-1 text-xs rounded-lg bg-emerald-900/30 text-emerald-400 hover:bg-emerald-900/50 transition-all">
                    Konfirmasi
                  </button>
                  <button v-if="['pending','confirmed'].includes(b.status)" @click="cancelBooking(b)"
                    class="px-3 py-1 text-xs rounded-lg bg-red-900/30 text-red-400 hover:bg-red-900/50 transition-all">
                    Batal
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-16 text-center text-neutral-500">Tidak ada booking ditemukan</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import api from '@/services/api'

const toast = useToast()
const bookings = ref([])
const loading = ref(true)
const activeFilter = ref('all')
const dateFilter = ref('')

const filters = [
  { value: 'all', label: 'Semua' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
]

const headers = ['Kode Booking', 'Pelanggan', 'Meja', 'Jadwal', 'Total', 'Status', 'Pembayaran', 'Aksi']

const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
const formatDateShort = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
const formatPrice = (p) => `Rp ${parseInt(p).toLocaleString('id-ID')}`
const statusLabel = (s) => ({ pending: 'Pending', confirmed: 'Confirmed', cancelled: 'Cancelled', completed: 'Completed' }[s] || s)
const statusClass = (s) => ({ pending: 'bg-amber-900/30 text-amber-400', confirmed: 'bg-emerald-900/30 text-emerald-400', cancelled: 'bg-red-900/30 text-red-400', completed: 'bg-blue-900/30 text-blue-400' }[s] || '')
const paymentStatusLabel = (s) => (!s ? 'Belum Bayar' : { pending: 'Menunggu', verified: 'Terverifikasi', rejected: 'Ditolak' }[s] || s)
const paymentStatusClass = (s) => ({ pending: 'bg-amber-900/30 text-amber-400', verified: 'bg-emerald-900/30 text-emerald-400', rejected: 'bg-red-900/30 text-red-400' }[s] || 'bg-neutral-800 text-neutral-500')

const loadBookings = async () => {
  loading.value = true
  try {
    const params = {}
    if (activeFilter.value !== 'all') params.status = activeFilter.value
    if (dateFilter.value) params.date = dateFilter.value
    const { data } = await api.get('/bookings', { params })
    bookings.value = data.data
  } catch {} finally { loading.value = false }
}

const confirmBooking = async (b) => {
  try {
    await api.post(`/bookings/${b.id}/confirm`)
    toast.success('Booking berhasil dikonfirmasi!')
    await loadBookings()
  } catch (err) { toast.error(err.response?.data?.message || 'Gagal mengkonfirmasi.') }
}

const cancelBooking = async (b) => {
  if (!confirm(`Batalkan booking ${b.booking_code}?`)) return
  try {
    await api.post(`/bookings/${b.id}/cancel`, { reason: 'Dibatalkan oleh admin' })
    toast.success('Booking berhasil dibatalkan!')
    await loadBookings()
  } catch (err) { toast.error(err.response?.data?.message || 'Gagal membatalkan.') }
}

onMounted(loadBookings)
</script>
