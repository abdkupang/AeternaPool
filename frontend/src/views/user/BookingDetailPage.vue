<template>
  <div class="max-w-3xl mx-auto space-y-6 animate-fade-in">
    <button @click="$router.back()" class="inline-flex items-center gap-2 text-neutral-400 hover:text-amber-400 text-sm transition-colors">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
      Kembali
    </button>

    <div v-if="loading" class="space-y-4">
      <div class="card-dark p-6 animate-pulse h-48" />
      <div class="card-dark p-6 animate-pulse h-32" />
    </div>

    <template v-else-if="booking">
      <!-- Header card -->
      <div class="card-dark p-6">
        <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
          <div>
            <p class="text-neutral-500 text-xs mb-1">Kode Booking</p>
            <h1 class="font-display text-xl font-bold text-white">{{ booking.booking_code }}</h1>
          </div>
          <div class="flex flex-wrap gap-2">
            <span class="badge-status text-sm" :class="statusClass(booking.status)">{{ statusLabel(booking.status) }}</span>
            <span v-if="booking.payment_status" class="badge-status text-sm" :class="paymentStatusClass(booking.payment_status)">
              Pembayaran: {{ paymentStatusLabel(booking.payment_status) }}
            </span>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div class="space-y-4">
            <div>
              <p class="text-neutral-500 text-xs mb-1">Meja</p>
              <p class="text-white font-medium">{{ booking.table_name }} <span class="text-neutral-500">({{ booking.table_number }})</span></p>
            </div>
            <div>
              <p class="text-neutral-500 text-xs mb-1">Tanggal</p>
              <p class="text-white">{{ formatDate(booking.booking_date) }}</p>
            </div>
            <div>
              <p class="text-neutral-500 text-xs mb-1">Waktu Bermain</p>
              <p class="text-white">{{ booking.start_time?.slice(0,5) }} – {{ booking.end_time?.slice(0,5) }} ({{ booking.duration_hours }} jam)</p>
            </div>
          </div>
          <div class="space-y-4">
            <div>
              <p class="text-neutral-500 text-xs mb-1">Catatan</p>
              <p class="text-white">{{ booking.notes || '-' }}</p>
            </div>
            <div>
              <p class="text-neutral-500 text-xs mb-1">Total Pembayaran</p>
              <p class="font-display text-2xl font-bold gold-text">{{ formatPrice(booking.total_price) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Payment section -->
      <div class="card-dark p-6">
        <h2 class="font-display text-lg font-bold text-white mb-6">Pembayaran</h2>

        <!-- Already has payment proof -->
        <template v-if="booking.payment_proof">
          <div class="mb-4 p-4 rounded-xl bg-neutral-800">
            <p class="text-neutral-400 text-sm mb-2">Bukti Transfer:</p>
            <img :src="booking.payment_proof" alt="Bukti Transfer" class="max-h-48 rounded-lg object-contain" />
          </div>
          <div v-if="booking.payment_status === 'rejected'" class="mb-4 p-4 rounded-xl bg-red-900/20 border border-red-900/40">
            <p class="text-red-400 text-sm font-medium mb-1">Pembayaran Ditolak</p>
            <p class="text-red-300 text-xs">{{ booking.reject_reason }}</p>
          </div>
          <p v-if="booking.payment_status === 'pending'" class="text-amber-400 text-sm mb-4">Menunggu verifikasi admin...</p>
          <p v-if="booking.payment_status === 'verified'" class="text-emerald-400 text-sm mb-4">✓ Pembayaran telah diverifikasi!</p>
        </template>

        <!-- Upload payment if needed -->
        <template v-if="canUploadPayment">
          <div class="mb-6 grid md:grid-cols-3 gap-4">
            <div v-for="bank in bankAccounts" :key="bank.name" class="bg-neutral-800 rounded-xl p-4">
              <p class="text-amber-400 font-medium text-sm">{{ bank.name }}</p>
              <p class="text-white font-mono text-lg mt-1">{{ bank.number }}</p>
              <p class="text-neutral-500 text-xs">a.n. {{ bank.owner }}</p>
            </div>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">Upload Bukti Transfer</label>
              <div @click="fileInput?.click()"
                class="border-2 border-dashed border-neutral-700 rounded-xl p-8 text-center cursor-pointer hover:border-amber-700 transition-colors"
                :class="previewUrl ? 'border-amber-700' : ''">
                <div v-if="previewUrl">
                  <img :src="previewUrl" alt="Preview" class="max-h-40 mx-auto rounded-lg object-contain mb-3" />
                  <p class="text-amber-400 text-sm">Klik untuk ganti gambar</p>
                </div>
                <div v-else>
                  <svg class="w-10 h-10 text-neutral-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                  </svg>
                  <p class="text-neutral-400 text-sm">Klik untuk upload bukti transfer</p>
                  <p class="text-neutral-600 text-xs mt-1">JPG, PNG max 5MB</p>
                </div>
              </div>
              <input ref="fileInput" type="file" accept="image/*" @change="handleFileChange" class="hidden" />
            </div>
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">Catatan Transfer <span class="text-neutral-600">(opsional)</span></label>
              <input v-model="paymentNotes" type="text" placeholder="Misal: Transfer dari BCA atas nama Budi" class="input-dark" />
            </div>
            <p v-if="uploadError" class="text-red-400 text-sm">{{ uploadError }}</p>
            <button @click="handleUploadPayment" class="btn-gold py-3 w-full" :disabled="!selectedFile || uploading">
              <span v-if="uploading" class="flex items-center justify-center gap-2">
                <svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Mengupload...
              </span>
              <span v-else>Upload Bukti Pembayaran</span>
            </button>
          </div>
        </template>
      </div>

      <!-- Cancel button -->
      <div v-if="canCancel" class="card-dark p-6">
        <h3 class="text-white font-medium mb-3">Batalkan Booking</h3>
        <p class="text-neutral-400 text-sm mb-4">Pembatalan dapat dilakukan maksimal 2 jam sebelum jadwal bermain.</p>
        <button @click="showCancelModal = true" class="px-6 py-2.5 rounded-lg border border-red-800 text-red-400 hover:bg-red-900/20 text-sm transition-all">
          Batalkan Booking
        </button>
      </div>
    </template>

    <!-- Cancel Modal -->
    <div v-if="showCancelModal" class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div class="card-dark p-8 max-w-sm w-full animate-slide-up">
        <h3 class="font-display text-xl font-bold text-white mb-2">Batalkan Booking?</h3>
        <p class="text-neutral-400 text-sm mb-6">Tindakan ini tidak dapat diurungkan.</p>
        <div class="mb-4">
          <label class="block text-sm text-neutral-400 mb-1.5">Alasan Pembatalan</label>
          <input v-model="cancelReason" type="text" placeholder="Masukkan alasan (opsional)" class="input-dark" />
        </div>
        <div class="flex gap-3">
          <button @click="showCancelModal = false" class="btn-outline-gold flex-1 py-2.5">Batal</button>
          <button @click="handleCancel" class="flex-1 py-2.5 rounded-lg bg-red-700 hover:bg-red-600 text-white text-sm font-medium transition-all" :disabled="cancelling">
            {{ cancelling ? 'Memproses...' : 'Ya, Batalkan' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import api from '@/services/api'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const booking = ref(null)
const loading = ref(true)
const fileInput = ref(null)
const selectedFile = ref(null)
const previewUrl = ref('')
const paymentNotes = ref('')
const uploading = ref(false)
const uploadError = ref('')
const showCancelModal = ref(false)
const cancelReason = ref('')
const cancelling = ref(false)

const canUploadPayment = computed(() => {
  if (!booking.value) return false
  if (['cancelled', 'completed'].includes(booking.value.status)) return false
  if (booking.value.payment_status === 'verified') return false
  return true
})

const canCancel = computed(() => booking.value && ['pending', 'confirmed'].includes(booking.value.status))

const bankAccounts = [
  { name: 'BCA', number: '1234567890', owner: 'Aeterna Pool' },
  { name: 'Mandiri', number: '0987654321', owner: 'Aeterna Pool' },
  { name: 'BNI', number: '1122334455', owner: 'Aeterna Pool' },
]

const formatDate = (d) => d ? new Date(d).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '-'
const formatPrice = (p) => `Rp ${parseInt(p).toLocaleString('id-ID')}`
const statusLabel = (s) => ({ pending: 'Menunggu Konfirmasi', confirmed: 'Dikonfirmasi', cancelled: 'Dibatalkan', completed: 'Selesai' }[s] || s)
const statusClass = (s) => ({ pending: 'bg-amber-900/30 text-amber-400', confirmed: 'bg-emerald-900/30 text-emerald-400', cancelled: 'bg-red-900/30 text-red-400', completed: 'bg-blue-900/30 text-blue-400' }[s] || '')
const paymentStatusLabel = (s) => ({ pending: 'Menunggu Verifikasi', verified: 'Terverifikasi', rejected: 'Ditolak' }[s] || s)
const paymentStatusClass = (s) => ({ pending: 'bg-amber-900/30 text-amber-400', verified: 'bg-emerald-900/30 text-emerald-400', rejected: 'bg-red-900/30 text-red-400' }[s] || '')

const handleFileChange = (e) => {
  const file = e.target.files[0]
  if (!file) return
  selectedFile.value = file
  previewUrl.value = URL.createObjectURL(file)
}

const handleUploadPayment = async () => {
  if (!selectedFile.value) return
  uploading.value = true
  uploadError.value = ''
  try {
    const fd = new FormData()
    fd.append('payment_proof', selectedFile.value)
    fd.append('booking_id', booking.value.id)
    fd.append('notes', paymentNotes.value)
    await api.post('/payments/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
    toast.success('Bukti pembayaran berhasil diupload!')
    await loadBooking()
  } catch (err) {
    uploadError.value = err.response?.data?.message || 'Upload gagal. Coba lagi.'
  } finally { uploading.value = false }
}

const handleCancel = async () => {
  cancelling.value = true
  try {
    await api.post(`/bookings/${booking.value.id}/cancel`, { reason: cancelReason.value })
    toast.success('Booking berhasil dibatalkan.')
    showCancelModal.value = false
    await loadBooking()
  } catch (err) {
    toast.error(err.response?.data?.message || 'Gagal membatalkan booking.')
  } finally { cancelling.value = false }
}

const loadBooking = async () => {
  const { data } = await api.get(`/bookings/${route.params.id}`)
  booking.value = data.data
}

onMounted(async () => {
  try { await loadBooking() } catch {} finally { loading.value = false }
})
</script>
