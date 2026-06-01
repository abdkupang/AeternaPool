<template>
  <div class="space-y-6 animate-fade-in">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-display text-2xl font-bold text-white">Manajemen Meja</h1>
        <p class="text-neutral-400 text-sm mt-1">Kelola semua meja bilyard Aeterna Pool.</p>
      </div>
      <button @click="openModal()" class="btn-gold py-2.5">+ Tambah Meja</button>
    </div>

    <!-- Table list -->
    <div v-if="loading" class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="i in 6" :key="i" class="card-dark p-5 animate-pulse h-48" />
    </div>
    <div v-else-if="tables.length" class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="t in tables" :key="t.id" class="card-dark overflow-hidden hover:border-neutral-700 transition-all">
        <div class="h-36 bg-gradient-to-br relative overflow-hidden" :class="tableGradient(t.type)">
          <img v-if="t.image" :src="t.image" :alt="t.name" class="w-full h-full object-cover" />
          <div v-else class="w-full h-full flex items-center justify-center text-5xl opacity-20">🎱</div>
          <div class="absolute top-3 right-3">
            <span class="badge-status text-xs" :class="statusClass(t.status)">{{ statusLabel(t.status) }}</span>
          </div>
        </div>
        <div class="p-4">
          <div class="flex items-start justify-between mb-2">
            <div>
              <h3 class="text-white font-medium text-sm">{{ t.name }}</h3>
              <p class="text-neutral-500 text-xs">{{ t.table_number }} · {{ t.type }}</p>
            </div>
            <div class="text-amber-400 font-bold text-sm">{{ formatPrice(t.price_per_hour) }}/jam</div>
          </div>
          <div class="flex gap-2 mt-4">
            <button @click="openModal(t)" class="flex-1 py-1.5 text-xs rounded-lg border border-neutral-700 text-neutral-300 hover:border-amber-700 hover:text-amber-400 transition-all">Edit</button>
            <button @click="toggleStatus(t)" class="flex-1 py-1.5 text-xs rounded-lg border border-neutral-700 text-neutral-300 hover:border-amber-700 hover:text-amber-400 transition-all">
              {{ t.status === 'maintenance' ? 'Aktifkan' : 'Maintenance' }}
            </button>
            <button @click="deleteTable(t)" class="py-1.5 px-3 text-xs rounded-lg border border-red-900/40 text-red-400 hover:bg-red-900/20 transition-all">Hapus</button>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="card-dark p-16 text-center text-neutral-500">Belum ada meja. Tambah meja baru.</div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div class="card-dark w-full max-w-lg my-4 animate-slide-up">
        <div class="p-6 border-b border-neutral-800 flex items-center justify-between">
          <h2 class="font-display text-xl font-bold text-white">{{ editingTable ? 'Edit Meja' : 'Tambah Meja Baru' }}</h2>
          <button @click="showModal = false" class="text-neutral-500 hover:text-white">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <form @submit.prevent="handleSave" class="p-6 space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs text-neutral-400 mb-1.5">Nomor Meja</label>
              <input v-model="modalForm.table_number" type="text" placeholder="T01" class="input-dark" required :disabled="!!editingTable" />
            </div>
            <div>
              <label class="block text-xs text-neutral-400 mb-1.5">Nama Meja</label>
              <input v-model="modalForm.name" type="text" placeholder="Meja Standar 1" class="input-dark" required />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs text-neutral-400 mb-1.5">Tipe</label>
              <select v-model="modalForm.type" class="input-dark" required>
                <option value="standard">Standard</option>
                <option value="vip">VIP</option>
                <option value="tournament">Tournament</option>
              </select>
            </div>
            <div>
              <label class="block text-xs text-neutral-400 mb-1.5">Harga/Jam (Rp)</label>
              <input v-model="modalForm.price_per_hour" type="number" placeholder="30000" class="input-dark" required min="1" />
            </div>
          </div>
          <div v-if="editingTable">
            <label class="block text-xs text-neutral-400 mb-1.5">Status</label>
            <select v-model="modalForm.status" class="input-dark">
              <option value="available">Tersedia</option>
              <option value="in_use">Digunakan</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
          <div>
            <label class="block text-xs text-neutral-400 mb-1.5">Deskripsi</label>
            <textarea v-model="modalForm.description" rows="3" class="input-dark resize-none" placeholder="Deskripsi meja..." />
          </div>
          <div>
            <label class="block text-xs text-neutral-400 mb-1.5">Fitur (pisahkan dengan koma)</label>
            <input v-model="featuresInput" type="text" placeholder="AC, Wi-Fi, Stik premium" class="input-dark" />
          </div>
          <div>
            <label class="block text-xs text-neutral-400 mb-1.5">Foto Meja</label>
            <input type="file" accept="image/*" @change="handleImageChange" class="input-dark py-2 text-sm" />
            <img v-if="imagePreview" :src="imagePreview" class="mt-2 h-24 rounded-lg object-cover" />
          </div>
          <p v-if="modalError" class="text-red-400 text-sm">{{ modalError }}</p>
          <div class="flex gap-3 pt-2">
            <button type="button" @click="showModal = false" class="btn-outline-gold flex-1 py-2.5">Batal</button>
            <button type="submit" class="btn-gold flex-1 py-2.5" :disabled="saving">
              {{ saving ? 'Menyimpan...' : (editingTable ? 'Simpan Perubahan' : 'Tambah Meja') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import api from '@/services/api'

const toast = useToast()
const tables = ref([])
const loading = ref(true)
const showModal = ref(false)
const editingTable = ref(null)
const saving = ref(false)
const modalError = ref('')
const imageFile = ref(null)
const imagePreview = ref('')
const featuresInput = ref('')

const modalForm = ref({ table_number: '', name: '', type: 'standard', price_per_hour: '', status: 'available', description: '' })

const formatPrice = (p) => `Rp ${parseInt(p).toLocaleString('id-ID')}`
const statusLabel = (s) => ({ available: 'Tersedia', in_use: 'Digunakan', maintenance: 'Maintenance' }[s] || s)
const statusClass = (s) => ({ available: 'bg-emerald-900/80 text-emerald-400', in_use: 'bg-red-900/80 text-red-400', maintenance: 'bg-amber-900/80 text-amber-400' }[s] || '')
const tableGradient = (t) => ({ standard: 'from-neutral-800 to-neutral-900', vip: 'from-amber-900/40 to-neutral-900', tournament: 'from-amber-800/40 to-neutral-900' }[t] || '')

const openModal = (table = null) => {
  editingTable.value = table
  imagePreview.value = ''
  imageFile.value = null
  modalError.value = ''
  if (table) {
    modalForm.value = { ...table }
    const features = typeof table.features === 'string' ? JSON.parse(table.features || '[]') : (table.features || [])
    featuresInput.value = features.join(', ')
  } else {
    modalForm.value = { table_number: '', name: '', type: 'standard', price_per_hour: '', status: 'available', description: '' }
    featuresInput.value = ''
  }
  showModal.value = true
}

const handleImageChange = (e) => {
  imageFile.value = e.target.files[0]
  if (imageFile.value) imagePreview.value = URL.createObjectURL(imageFile.value)
}

const handleSave = async () => {
  modalError.value = ''
  saving.value = true
  try {
    const fd = new FormData()
    Object.entries(modalForm.value).forEach(([k, v]) => { if (v !== null && v !== undefined) fd.append(k, v) })
    const features = featuresInput.value.split(',').map(f => f.trim()).filter(Boolean)
    fd.set('features', JSON.stringify(features))
    if (imageFile.value) fd.append('image', imageFile.value)

    if (editingTable.value) {
      await api.put(`/tables/${editingTable.value.id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      toast.success('Meja berhasil diperbarui!')
    } else {
      await api.post('/tables', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      toast.success('Meja berhasil ditambahkan!')
    }
    showModal.value = false
    await loadTables()
  } catch (err) {
    modalError.value = err.response?.data?.message || 'Gagal menyimpan data.'
  } finally { saving.value = false }
}

const toggleStatus = async (table) => {
  const newStatus = table.status === 'maintenance' ? 'available' : 'maintenance'
  try {
    await api.put(`/tables/${table.id}`, { ...table, status: newStatus, features: table.features })
    toast.success(`Status meja diperbarui menjadi ${newStatus}`)
    await loadTables()
  } catch { toast.error('Gagal mengubah status meja.') }
}

const deleteTable = async (table) => {
  if (!confirm(`Hapus meja ${table.name}?`)) return
  try {
    await api.delete(`/tables/${table.id}`)
    toast.success('Meja berhasil dihapus!')
    await loadTables()
  } catch { toast.error('Gagal menghapus meja.') }
}

const loadTables = async () => {
  const { data } = await api.get('/tables')
  tables.value = data.data
}

onMounted(async () => {
  try { await loadTables() } catch {} finally { loading.value = false }
})
</script>
