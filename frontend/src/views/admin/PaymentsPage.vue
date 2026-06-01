<template>
  <div class="space-y-6 animate-fade-in">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Manajemen Pembayaran</h1>
      <p class="text-neutral-400 text-sm mt-1">Verifikasi bukti pembayaran pelanggan.</p>
    </div>

    <!-- Filter -->
    <div class="flex flex-wrap gap-2">
      <button v-for="f in filters" :key="f.value" @click="activeFilter = f.value; loadPayments()"
        class="px-4 py-1.5 rounded-full text-sm border transition-all"
        :class="activeFilter === f.value ? 'bg-amber-600 border-amber-600 text-white' : 'border-neutral-700 text-neutral-400 hover:border-neutral-500'">
        {{ f.label }}
      </button>
    </div>

    <!-- Payments grid -->
    <div v-if="loading" class="grid md:grid-cols-2 gap-4">
      <div v-for="i in 4" :key="i" class="card-dark p-6 animate-pulse h-48" />
    </div>
    <div v-else-if="payments.length" class="grid md:grid-cols-2 gap-4">
      <div v-for="p in payments" :key="p.id" class="card-dark overflow-hidden hover:border-neutral-700 transition-all">
        <div class="p-5 border-b border-neutral-800">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="text-white font-medium">{{ p.user_name }}</p>
              <p class="text-neutral-500 text-xs">{{ p.user_email }}</p>
              <p class="text-neutral-400 text-sm mt-1">{{ p.booking_code }} · {{ p.table_name }}</p>
              <p class="text-neutral-500 text-xs">{{ formatDate(p.booking_date) }}</p>
            </div>
            <div class="text-right shrink-0">
              <div class="font-display text-lg font-bold gold-text">{{ formatPrice(p.amount) }}</div>
              <span class="badge-status text-xs mt-1 block" :class="statusClass(p.status)">{{ statusLabel(p.status) }}</span>
            </div>
          </div>
        </div>

        <!-- Payment proof -->
        <div class="p-5">
          <div v-if="p.payment_proof" class="mb-4">
            <p class="text-neutral-500 text-xs mb-2">Bukti Transfer:</p>
            <img :src="p.payment_proof" :alt="`Bukti ${p.booking_code}`"
              class="h-32 w-full object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
              @click="viewImage(p.payment_proof)" />
          </div>
          <div v-else class="mb-4 py-6 rounded-lg bg-neutral-800 text-center">
            <p class="text-neutral-500 text-sm">Belum upload bukti transfer</p>
          </div>

          <!-- Reject reason -->
          <div v-if="p.status === 'rejected' && p.reject_reason" class="mb-4 p-3 rounded-lg bg-red-900/20 border border-red-900/30">
            <p class="text-red-400 text-xs">Alasan ditolak: {{ p.reject_reason }}</p>
          </div>

          <!-- Actions -->
          <div v-if="p.status === 'pending' && p.payment_proof" class="flex gap-2">
            <button @click="verifyPayment(p)" class="flex-1 py-2 text-sm rounded-lg bg-emerald-900/30 text-emerald-400 hover:bg-emerald-900/50 border border-emerald-900/40 transition-all">
              ✓ Verifikasi
            </button>
            <button @click="openRejectModal(p)" class="flex-1 py-2 text-sm rounded-lg bg-red-900/30 text-red-400 hover:bg-red-900/50 border border-red-900/40 transition-all">
              ✗ Tolak
            </button>
          </div>
          <div v-else-if="p.status === 'verified'" class="py-2 text-center">
            <span class="text-emerald-400 text-sm">✓ Sudah Diverifikasi</span>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="card-dark p-16 text-center text-neutral-500">Tidak ada pembayaran ditemukan</div>

    <!-- Reject Modal -->
    <div v-if="showRejectModal" class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div class="card-dark p-8 max-w-sm w-full animate-slide-up">
        <h3 class="font-display text-xl font-bold text-white mb-4">Tolak Pembayaran</h3>
        <div class="mb-5">
          <label class="block text-sm text-neutral-400 mb-1.5">Alasan Penolakan</label>
          <textarea v-model="rejectReason" rows="3" class="input-dark resize-none" placeholder="Tuliskan alasan penolakan..." required />
        </div>
        <div class="flex gap-3">
          <button @click="showRejectModal = false" class="btn-outline-gold flex-1 py-2.5">Batal</button>
          <button @click="rejectPayment" class="flex-1 py-2.5 rounded-lg bg-red-700 hover:bg-red-600 text-white text-sm transition-all" :disabled="rejecting">
            {{ rejecting ? 'Memproses...' : 'Tolak Pembayaran' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Image Lightbox -->
    <div v-if="lightboxUrl" @click="lightboxUrl = ''" class="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 cursor-pointer">
      <img :src="lightboxUrl" class="max-w-full max-h-full rounded-xl object-contain" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import api from '@/services/api'

const toast = useToast()
const payments = ref([])
const loading = ref(true)
const activeFilter = ref('all')
const showRejectModal = ref(false)
const selectedPayment = ref(null)
const rejectReason = ref('')
const rejecting = ref(false)
const lightboxUrl = ref('')

const filters = [
  { value: 'all', label: 'Semua' },
  { value: 'pending', label: 'Menunggu' },
  { value: 'verified', label: 'Terverifikasi' },
  { value: 'rejected', label: 'Ditolak' },
]

const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
const formatPrice = (p) => `Rp ${parseInt(p).toLocaleString('id-ID')}`
const statusLabel = (s) => ({ pending: 'Menunggu', verified: 'Terverifikasi', rejected: 'Ditolak' }[s] || s)
const statusClass = (s) => ({ pending: 'bg-amber-900/30 text-amber-400', verified: 'bg-emerald-900/30 text-emerald-400', rejected: 'bg-red-900/30 text-red-400' }[s] || '')

const loadPayments = async () => {
  loading.value = true
  try {
    const params = activeFilter.value !== 'all' ? { status: activeFilter.value } : {}
    const { data } = await api.get('/payments', { params })
    payments.value = data.data
  } catch {} finally { loading.value = false }
}

const verifyPayment = async (p) => {
  try {
    await api.post(`/payments/${p.id}/verify`)
    toast.success('Pembayaran berhasil diverifikasi!')
    await loadPayments()
  } catch (err) { toast.error(err.response?.data?.message || 'Gagal verifikasi.') }
}

const openRejectModal = (p) => {
  selectedPayment.value = p
  rejectReason.value = ''
  showRejectModal.value = true
}

const rejectPayment = async () => {
  if (!rejectReason.value.trim()) { toast.error('Masukkan alasan penolakan'); return }
  rejecting.value = true
  try {
    await api.post(`/payments/${selectedPayment.value.id}/reject`, { reason: rejectReason.value })
    toast.success('Pembayaran berhasil ditolak.')
    showRejectModal.value = false
    await loadPayments()
  } catch { toast.error('Gagal menolak pembayaran.') }
  finally { rejecting.value = false }
}

const viewImage = (url) => { lightboxUrl.value = url }

onMounted(loadPayments)
</script>
