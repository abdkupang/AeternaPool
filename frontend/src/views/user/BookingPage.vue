<template>
  <div class="max-w-4xl mx-auto space-y-8 animate-fade-in">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Booking Meja</h1>
      <p class="text-neutral-400 text-sm mt-1">Pilih meja, tanggal, dan durasi bermain Anda.</p>
    </div>

    <!-- Step indicator -->
    <div class="flex items-center gap-2">
      <div v-for="(step, i) in steps" :key="i" class="flex items-center">
        <div class="flex items-center gap-2 text-sm"
          :class="currentStep >= i ? 'text-amber-400' : 'text-neutral-600'">
          <div class="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold"
            :class="currentStep > i ? 'bg-amber-500 border-amber-500 text-white' : currentStep === i ? 'border-amber-500 text-amber-400' : 'border-neutral-700 text-neutral-600'">
            <svg v-if="currentStep > i" class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
            </svg>
            <span v-else>{{ i + 1 }}</span>
          </div>
          <span class="hidden md:inline">{{ step }}</span>
        </div>
        <div v-if="i < steps.length - 1" class="w-8 md:w-16 h-px mx-2"
          :class="currentStep > i ? 'bg-amber-500' : 'bg-neutral-700'" />
      </div>
    </div>

    <form @submit.prevent="handleSubmit">
      <!-- Step 1: Select table -->
      <div v-show="currentStep === 0" class="space-y-6">
        <div class="card-dark p-6">
          <h2 class="font-display text-lg font-bold text-white mb-6">Pilih Meja</h2>
          <div v-if="loadingTables" class="grid md:grid-cols-2 gap-4">
            <div v-for="i in 4" :key="i" class="animate-pulse h-24 bg-neutral-800 rounded-xl" />
          </div>
          <div v-else class="grid md:grid-cols-2 gap-4">
            <div v-for="table in availableTables" :key="table.id"
              @click="selectTable(table)"
              class="p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center gap-4"
              :class="form.table_id == table.id
                ? 'border-amber-500 bg-amber-900/20'
                : 'border-neutral-700 bg-neutral-800/50 hover:border-neutral-600'">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                :class="{ 'bg-amber-900/40': table.type === 'vip', 'bg-neutral-700': table.type === 'standard', 'bg-amber-800/40': table.type === 'tournament' }">
                🎱
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-white font-medium text-sm">{{ table.name }}</p>
                <p class="text-neutral-500 text-xs capitalize">{{ table.type }} · {{ table.table_number }}</p>
              </div>
              <div class="text-right shrink-0">
                <div class="text-amber-400 font-bold text-sm">{{ formatPrice(table.price_per_hour) }}</div>
                <div class="text-neutral-600 text-xs">/jam</div>
              </div>
            </div>
          </div>
          <p v-if="formErrors.table_id" class="text-red-400 text-xs mt-2">{{ formErrors.table_id }}</p>
        </div>
        <div class="flex justify-end">
          <button type="button" @click="nextStep" class="btn-gold px-8 py-3">Lanjut →</button>
        </div>
      </div>

      <!-- Step 2: Date & Time -->
      <div v-show="currentStep === 1" class="space-y-6">
        <div class="card-dark p-6 space-y-6">
          <h2 class="font-display text-lg font-bold text-white">Pilih Jadwal</h2>

          <div class="grid md:grid-cols-2 gap-5">
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">Tanggal Bermain</label>
              <input v-model="form.booking_date" type="date" class="input-dark" :min="minDate" required />
              <p v-if="formErrors.booking_date" class="text-red-400 text-xs mt-1">{{ formErrors.booking_date }}</p>
            </div>
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">Jam Mulai</label>
              <select v-model="form.start_time" class="input-dark" required>
                <option value="">Pilih jam mulai</option>
                <option v-for="h in timeSlots" :key="h.value" :value="h.value"
                  :disabled="isTimeBooked(h.value)">
                  {{ h.label }} {{ isTimeBooked(h.value) ? '(Terisi)' : '' }}
                </option>
              </select>
              <p v-if="formErrors.start_time" class="text-red-400 text-xs mt-1">{{ formErrors.start_time }}</p>
            </div>
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">Durasi Bermain</label>
              <select v-model="form.duration_hours" class="input-dark" required>
                <option value="">Pilih durasi</option>
                <option v-for="d in durations" :key="d.value" :value="d.value">{{ d.label }}</option>
              </select>
              <p v-if="formErrors.duration_hours" class="text-red-400 text-xs mt-1">{{ formErrors.duration_hours }}</p>
            </div>
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">Catatan <span class="text-neutral-600">(opsional)</span></label>
              <input v-model="form.notes" type="text" placeholder="Misal: butuh stik ekstra" class="input-dark" />
            </div>
          </div>

          <!-- Summary -->
          <div v-if="selectedTable && form.start_time && form.duration_hours" class="p-4 rounded-xl bg-amber-900/10 border border-amber-900/30">
            <h3 class="text-amber-400 font-medium text-sm mb-3">Ringkasan Booking</h3>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between text-neutral-300">
                <span>Meja</span><span>{{ selectedTable.name }}</span>
              </div>
              <div class="flex justify-between text-neutral-300">
                <span>Tanggal</span><span>{{ formatDate(form.booking_date) }}</span>
              </div>
              <div class="flex justify-between text-neutral-300">
                <span>Jam</span><span>{{ form.start_time }} – {{ estimatedEndTime }}</span>
              </div>
              <div class="flex justify-between text-neutral-300">
                <span>Durasi</span><span>{{ form.duration_hours }} jam</span>
              </div>
              <div class="border-t border-amber-900/30 pt-2 flex justify-between text-white font-bold">
                <span>Total</span><span class="gold-text text-lg">{{ formatPrice(totalPrice) }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-between">
          <button type="button" @click="currentStep = 0" class="btn-outline-gold px-8 py-3">← Kembali</button>
          <button type="button" @click="nextStep" class="btn-gold px-8 py-3">Lanjut →</button>
        </div>
      </div>

      <!-- Step 3: Confirm -->
      <div v-show="currentStep === 2" class="space-y-6">
        <div class="card-dark p-6">
          <h2 class="font-display text-lg font-bold text-white mb-6">Konfirmasi Booking</h2>
          <div class="space-y-3">
            <div v-for="row in confirmRows" :key="row.label" class="flex justify-between py-3 border-b border-neutral-800 last:border-0">
              <span class="text-neutral-400 text-sm">{{ row.label }}</span>
              <span class="text-white text-sm font-medium">{{ row.value }}</span>
            </div>
            <div class="flex justify-between py-3">
              <span class="text-neutral-400 font-medium">Total Pembayaran</span>
              <span class="font-display text-xl font-bold gold-text">{{ formatPrice(totalPrice) }}</span>
            </div>
          </div>
        </div>

        <div class="card-dark p-6">
          <h3 class="text-white font-medium mb-3 text-sm">Info Pembayaran</h3>
          <p class="text-neutral-400 text-sm leading-relaxed">
            Setelah booking dikonfirmasi, Anda perlu melakukan transfer ke rekening berikut dan upload bukti transfer:
          </p>
          <div class="mt-4 grid md:grid-cols-3 gap-4">
            <div v-for="bank in bankAccounts" :key="bank.name" class="bg-neutral-800 rounded-xl p-4">
              <p class="text-amber-400 font-medium text-sm">{{ bank.name }}</p>
              <p class="text-white font-mono text-lg mt-1">{{ bank.number }}</p>
              <p class="text-neutral-500 text-xs">a.n. {{ bank.owner }}</p>
            </div>
          </div>
        </div>

        <p v-if="submitError" class="text-red-400 text-sm bg-red-900/20 border border-red-900/40 rounded-lg px-4 py-3">{{ submitError }}</p>

        <div class="flex justify-between">
          <button type="button" @click="currentStep = 1" class="btn-outline-gold px-8 py-3">← Kembali</button>
          <button type="submit" class="btn-gold px-8 py-3" :disabled="submitting">
            <span v-if="submitting" class="flex items-center gap-2">
              <svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              Memproses...
            </span>
            <span v-else>Konfirmasi Booking ✓</span>
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import api from '@/services/api'

const router = useRouter()
const route = useRoute()
const toast = useToast()

const currentStep = ref(0)
const steps = ['Pilih Meja', 'Jadwal & Durasi', 'Konfirmasi']
const tables = ref([])
const bookedSlots = ref([])
const loadingTables = ref(true)
const submitting = ref(false)
const submitError = ref('')
const formErrors = ref({})

const form = ref({
  table_id: route.query.table || '',
  booking_date: '',
  start_time: '',
  duration_hours: '',
  notes: '',
})

const availableTables = computed(() => tables.value.filter(t => t.status !== 'maintenance'))
const selectedTable = computed(() => tables.value.find(t => t.id == form.value.table_id))

const totalPrice = computed(() => {
  if (!selectedTable.value || !form.value.duration_hours) return 0
  return parseFloat(selectedTable.value.price_per_hour) * parseFloat(form.value.duration_hours)
})

const minDate = computed(() => new Date().toISOString().split('T')[0])

const timeSlots = Array.from({ length: 18 }, (_, i) => {
  const h = i + 9
  return { value: `${String(h).padStart(2,'0')}:00`, label: `${String(h).padStart(2,'0')}:00` }
})

const durations = [
  { value: '1', label: '1 Jam' },
  { value: '2', label: '2 Jam' },
  { value: '3', label: '3 Jam' },
  { value: '4', label: '4 Jam' },
  { value: '5', label: '5 Jam' },
]

const estimatedEndTime = computed(() => {
  if (!form.value.start_time || !form.value.duration_hours) return ''
  const [h, m] = form.value.start_time.split(':').map(Number)
  const endH = (h + parseInt(form.value.duration_hours)) % 24
  return `${String(endH).padStart(2,'0')}:00`
})

const isTimeBooked = (time) => {
  return bookedSlots.value.some(slot => {
    const slotStart = slot.start_time?.slice(0,5)
    const slotEnd = slot.end_time?.slice(0,5)
    return time >= slotStart && time < slotEnd
  })
}

const confirmRows = computed(() => [
  { label: 'Meja', value: selectedTable.value?.name },
  { label: 'Tipe', value: selectedTable.value?.type },
  { label: 'Tanggal', value: formatDate(form.value.booking_date) },
  { label: 'Jam Mulai', value: form.value.start_time },
  { label: 'Jam Selesai', value: estimatedEndTime.value },
  { label: 'Durasi', value: `${form.value.duration_hours} jam` },
  { label: 'Catatan', value: form.value.notes || '-' },
])

const bankAccounts = [
  { name: 'BCA', number: '1234567890', owner: 'Aeterna Pool' },
  { name: 'Mandiri', number: '0987654321', owner: 'Aeterna Pool' },
  { name: 'BNI', number: '1122334455', owner: 'Aeterna Pool' },
]

const formatPrice = (p) => `Rp ${parseInt(p || 0).toLocaleString('id-ID')}`
const formatDate = (d) => d ? new Date(d).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '-'

const selectTable = (table) => { form.value.table_id = table.id }

const nextStep = () => {
  formErrors.value = {}
  if (currentStep.value === 0) {
    if (!form.value.table_id) { formErrors.value.table_id = 'Pilih meja terlebih dahulu'; return }
  }
  if (currentStep.value === 1) {
    if (!form.value.booking_date) { formErrors.value.booking_date = 'Pilih tanggal'; return }
    if (!form.value.start_time) { formErrors.value.start_time = 'Pilih jam mulai'; return }
    if (!form.value.duration_hours) { formErrors.value.duration_hours = 'Pilih durasi'; return }
  }
  currentStep.value++
}

const handleSubmit = async () => {
  submitError.value = ''
  submitting.value = true
  try {
    const { data } = await api.post('/bookings', {
      table_id: form.value.table_id,
      booking_date: form.value.booking_date,
      start_time: form.value.start_time,
      duration_hours: parseFloat(form.value.duration_hours),
      notes: form.value.notes,
    })
    toast.success('Booking berhasil dibuat! Silakan lakukan pembayaran.')
    router.push(`/user/bookings/${data.data.id}`)
  } catch (err) {
    submitError.value = err.response?.data?.message || 'Booking gagal. Coba lagi.'
  } finally { submitting.value = false }
}

watch([() => form.value.table_id, () => form.value.booking_date], async () => {
  if (form.value.table_id && form.value.booking_date) {
    try {
      const { data } = await api.get('/tables/availability', {
        params: { table_id: form.value.table_id, date: form.value.booking_date }
      })
      bookedSlots.value = data.data.booked_slots
    } catch { bookedSlots.value = [] }
  }
})

onMounted(async () => {
  try {
    const { data } = await api.get('/tables')
    tables.value = data.data
  } catch {} finally { loadingTables.value = false }
})
</script>
