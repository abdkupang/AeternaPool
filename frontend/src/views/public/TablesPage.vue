<template>
  <div class="pt-24 pb-20">
    <Navbar />
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-12">
        <span class="text-amber-500 text-sm font-body tracking-widest uppercase">Koleksi Kami</span>
        <h1 class="section-title mt-2 mb-4">Daftar Meja Bilyard</h1>
        <p class="text-neutral-400 max-w-xl mx-auto">Pilih meja yang sesuai kebutuhan dan budget Anda.</p>
      </div>

      <!-- Filters -->
      <div class="flex flex-wrap gap-3 mb-8 justify-center">
        <button v-for="f in filters" :key="f.value" @click="activeFilter = f.value"
          class="px-5 py-2 rounded-full text-sm font-body transition-all duration-200 border"
          :class="activeFilter === f.value
            ? 'bg-amber-600 text-white border-amber-600'
            : 'border-neutral-700 text-neutral-400 hover:border-amber-700 hover:text-white'">
          {{ f.label }}
        </button>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="grid md:grid-cols-3 gap-6">
        <div v-for="i in 6" :key="i" class="card-dark p-6 animate-pulse">
          <div class="h-48 bg-neutral-800 rounded-lg mb-4" />
          <div class="h-4 bg-neutral-800 rounded w-3/4 mb-2" />
          <div class="h-4 bg-neutral-800 rounded w-1/2" />
        </div>
      </div>

      <!-- Tables grid -->
      <div v-else-if="filteredTables.length" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="table in filteredTables" :key="table.id"
          class="card-dark overflow-hidden group hover:border-amber-800/50 transition-all duration-300 hover:-translate-y-1">
          <!-- Image / Placeholder -->
          <div class="relative h-48 bg-gradient-to-br overflow-hidden" :class="tableGradient(table.type)">
            <img v-if="table.image" :src="table.image" :alt="table.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div v-else class="w-full h-full flex items-center justify-center">
              <span class="text-6xl opacity-40">🎱</span>
            </div>
            <!-- Status badge -->
            <div class="absolute top-3 right-3">
              <span class="badge-status" :class="statusClass(table.status)">{{ statusLabel(table.status) }}</span>
            </div>
            <!-- Type badge -->
            <div class="absolute top-3 left-3">
              <span class="badge-status bg-neutral-900/80 text-neutral-300 capitalize">{{ typeLabel(table.type) }}</span>
            </div>
          </div>

          <div class="p-6">
            <div class="flex items-start justify-between mb-3">
              <div>
                <h3 class="font-display text-lg font-bold text-white">{{ table.name }}</h3>
                <p class="text-neutral-500 text-xs">Meja {{ table.table_number }}</p>
              </div>
              <div class="text-right">
                <div class="font-display text-xl font-bold gold-text">{{ formatPrice(table.price_per_hour) }}</div>
                <div class="text-neutral-500 text-xs">/jam</div>
              </div>
            </div>

            <p class="text-neutral-400 text-sm mb-4 line-clamp-2">{{ table.description }}</p>

            <!-- Features -->
            <div v-if="table.features" class="flex flex-wrap gap-1 mb-5">
              <span v-for="f in parseFeatures(table.features).slice(0,3)" :key="f"
                class="text-xs bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded-full">
                {{ f }}
              </span>
            </div>

            <div class="flex gap-2">
              <RouterLink :to="`/tables/${table.id}`" class="btn-outline-gold flex-1 py-2 text-sm text-center">Detail</RouterLink>
              <RouterLink v-if="table.status === 'available'" to="/register" class="btn-gold flex-1 py-2 text-sm text-center">Booking</RouterLink>
              <span v-else class="flex-1 py-2 text-sm text-center rounded-lg bg-neutral-800 text-neutral-500 cursor-not-allowed">Tidak Tersedia</span>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-20">
        <p class="text-neutral-500 text-lg">Tidak ada meja ditemukan</p>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import Navbar from '@/components/common/Navbar.vue'
import Footer from '@/components/common/Footer.vue'
import api from '@/services/api'

const tables = ref([])
const loading = ref(true)
const activeFilter = ref('all')

const filters = [
  { value: 'all', label: 'Semua Meja' },
  { value: 'standard', label: 'Standar' },
  { value: 'vip', label: 'VIP' },
  { value: 'tournament', label: 'Tournament' },
]

const filteredTables = computed(() => {
  if (activeFilter.value === 'all') return tables.value
  return tables.value.filter(t => t.type === activeFilter.value)
})

const formatPrice = (p) => `Rp ${parseInt(p).toLocaleString('id-ID')}`
const parseFeatures = (f) => { try { return typeof f === 'string' ? JSON.parse(f) : f } catch { return [] } }
const tableGradient = (type) => ({ standard: 'from-neutral-800 to-neutral-900', vip: 'from-amber-900/40 to-neutral-900', tournament: 'from-amber-800/50 to-neutral-900' }[type] || 'from-neutral-800 to-neutral-900')
const statusLabel = (s) => ({ available: 'Tersedia', in_use: 'Digunakan', maintenance: 'Maintenance' }[s] || s)
const statusClass = (s) => ({ available: 'bg-emerald-900/80 text-emerald-400', in_use: 'bg-red-900/80 text-red-400', maintenance: 'bg-amber-900/80 text-amber-400' }[s] || '')
const typeLabel = (t) => ({ standard: 'Standar', vip: 'VIP', tournament: 'Tournament' }[t] || t)

onMounted(async () => {
  try {
    const { data } = await api.get('/tables')
    tables.value = data.data
  } catch { tables.value = [] }
  finally { loading.value = false }
})
</script>
