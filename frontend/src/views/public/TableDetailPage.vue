<template>
  <div class="pt-24 pb-20">
    <Navbar />
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div v-if="loading" class="animate-pulse">
        <div class="h-64 bg-neutral-800 rounded-2xl mb-8" />
        <div class="grid md:grid-cols-2 gap-8">
          <div class="space-y-4"><div class="h-8 bg-neutral-800 rounded w-3/4" /><div class="h-4 bg-neutral-800 rounded" /><div class="h-4 bg-neutral-800 rounded w-2/3" /></div>
        </div>
      </div>

      <template v-else-if="table">
        <RouterLink to="/tables" class="inline-flex items-center gap-2 text-neutral-400 hover:text-amber-400 text-sm mb-8 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          Kembali ke Daftar Meja
        </RouterLink>

        <div class="grid md:grid-cols-5 gap-8">
          <!-- Image -->
          <div class="md:col-span-3">
            <div class="aspect-video rounded-2xl bg-gradient-to-br overflow-hidden border border-neutral-800"
              :class="tableGradient(table.type)">
              <img v-if="table.image" :src="table.image" :alt="table.name" class="w-full h-full object-cover" />
              <div v-else class="w-full h-full flex items-center justify-center">
                <span class="text-8xl opacity-20">🎱</span>
              </div>
            </div>
          </div>

          <!-- Info -->
          <div class="md:col-span-2">
            <div class="flex items-start justify-between mb-4">
              <div>
                <span class="badge-status mb-2" :class="statusClass(table.status)">{{ statusLabel(table.status) }}</span>
                <h1 class="font-display text-2xl font-bold text-white">{{ table.name }}</h1>
                <p class="text-neutral-500 text-sm">Meja {{ table.table_number }} · {{ typeLabel(table.type) }}</p>
              </div>
            </div>

            <div class="text-4xl font-display font-bold gold-text mb-1">{{ formatPrice(table.price_per_hour) }}</div>
            <p class="text-neutral-500 text-sm mb-6">per jam</p>

            <p class="text-neutral-300 text-sm leading-relaxed mb-6">{{ table.description }}</p>

            <!-- Features -->
            <div v-if="features.length" class="mb-8">
              <h3 class="text-white font-medium mb-3 text-sm">Fasilitas:</h3>
              <div class="grid grid-cols-2 gap-2">
                <div v-for="f in features" :key="f" class="flex items-center gap-2 text-sm text-neutral-300">
                  <svg class="w-4 h-4 text-amber-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  {{ f }}
                </div>
              </div>
            </div>

            <div class="space-y-3">
              <template v-if="auth.isAuthenticated">
                <RouterLink v-if="table.status === 'available'"
                  :to="`/user/booking?table=${table.id}`" class="btn-gold w-full py-3 text-base">
                  Booking Sekarang
                </RouterLink>
                <span v-else class="btn-gold w-full py-3 text-base opacity-50 cursor-not-allowed">
                  Tidak Tersedia
                </span>
              </template>
              <RouterLink v-else to="/register" class="btn-gold w-full py-3 text-base text-center">
                Daftar untuk Booking
              </RouterLink>
              <RouterLink to="/tables" class="btn-outline-gold w-full py-3 text-sm text-center">
                Lihat Meja Lain
              </RouterLink>
            </div>
          </div>
        </div>
      </template>

      <div v-else class="text-center py-20">
        <p class="text-neutral-400">Meja tidak ditemukan.</p>
        <RouterLink to="/tables" class="btn-gold mt-4 inline-flex">Kembali</RouterLink>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from '@/components/common/Navbar.vue'
import Footer from '@/components/common/Footer.vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'

const auth = useAuthStore()
const route = useRoute()
const table = ref(null)
const loading = ref(true)

const features = computed(() => {
  if (!table.value?.features) return []
  try { return typeof table.value.features === 'string' ? JSON.parse(table.value.features) : table.value.features }
  catch { return [] }
})

const formatPrice = (p) => `Rp ${parseInt(p).toLocaleString('id-ID')}`
const tableGradient = (type) => ({ standard: 'from-neutral-800 to-neutral-900', vip: 'from-amber-900/40 to-neutral-900', tournament: 'from-amber-800/50 to-neutral-900' }[type] || '')
const statusLabel = (s) => ({ available: 'Tersedia', in_use: 'Digunakan', maintenance: 'Maintenance' }[s] || s)
const statusClass = (s) => ({ available: 'bg-emerald-900/80 text-emerald-400', in_use: 'bg-red-900/80 text-red-400', maintenance: 'bg-amber-900/80 text-amber-400' }[s] || '')
const typeLabel = (t) => ({ standard: 'Standar', vip: 'VIP', tournament: 'Tournament' }[t] || t)

onMounted(async () => {
  try {
    const { data } = await api.get(`/tables/${route.params.id}`)
    table.value = data.data
  } catch { table.value = null }
  finally { loading.value = false }
})
</script>
