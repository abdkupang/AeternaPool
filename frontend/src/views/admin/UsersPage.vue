<template>
  <div class="space-y-6 animate-fade-in">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Manajemen User</h1>
      <p class="text-neutral-400 text-sm mt-1">Kelola semua pengguna terdaftar.</p>
    </div>

    <div class="card-dark overflow-hidden">
      <div v-if="loading" class="p-6 space-y-3">
        <div v-for="i in 5" :key="i" class="animate-pulse h-16 bg-neutral-800 rounded-xl" />
      </div>
      <div v-else-if="users.length" class="overflow-x-auto">
        <table class="w-full">
          <thead class="border-b border-neutral-800">
            <tr>
              <th v-for="h in ['User', 'Email', 'No. HP', 'Role', 'Status', 'Bergabung', 'Aksi']" :key="h"
                class="px-4 py-3 text-left text-xs text-neutral-500 font-medium">{{ h }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-neutral-800">
            <tr v-for="u in users" :key="u.id" class="hover:bg-white/2 transition-colors">
              <td class="px-4 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {{ u.name.charAt(0).toUpperCase() }}
                  </div>
                  <span class="text-white text-sm font-medium">{{ u.name }}</span>
                </div>
              </td>
              <td class="px-4 py-4 text-neutral-300 text-sm">{{ u.email }}</td>
              <td class="px-4 py-4 text-neutral-400 text-sm">{{ u.phone || '-' }}</td>
              <td class="px-4 py-4">
                <span class="badge-status text-xs capitalize"
                  :class="u.role === 'admin' ? 'bg-purple-900/30 text-purple-400' : 'bg-blue-900/30 text-blue-400'">
                  {{ u.role }}
                </span>
              </td>
              <td class="px-4 py-4">
                <span class="badge-status text-xs"
                  :class="u.is_active ? 'bg-emerald-900/30 text-emerald-400' : 'bg-red-900/30 text-red-400'">
                  {{ u.is_active ? 'Aktif' : 'Nonaktif' }}
                </span>
              </td>
              <td class="px-4 py-4 text-neutral-500 text-sm">{{ formatDate(u.created_at) }}</td>
              <td class="px-4 py-4">
                <button v-if="u.role !== 'admin'" @click="toggleUser(u)"
                  class="px-3 py-1 text-xs rounded-lg border transition-all"
                  :class="u.is_active
                    ? 'border-red-900/40 text-red-400 hover:bg-red-900/20'
                    : 'border-emerald-900/40 text-emerald-400 hover:bg-emerald-900/20'">
                  {{ u.is_active ? 'Nonaktifkan' : 'Aktifkan' }}
                </button>
                <span v-else class="text-neutral-600 text-xs">Admin</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-16 text-center text-neutral-500">Tidak ada pengguna ditemukan</div>
    </div>

    <!-- Summary stats -->
    <div class="grid grid-cols-3 gap-4">
      <div class="card-dark p-4 text-center">
        <div class="font-display text-2xl font-bold gold-text">{{ users.length }}</div>
        <div class="text-neutral-500 text-xs mt-1">Total User</div>
      </div>
      <div class="card-dark p-4 text-center">
        <div class="font-display text-2xl font-bold text-emerald-400">{{ users.filter(u => u.is_active).length }}</div>
        <div class="text-neutral-500 text-xs mt-1">Aktif</div>
      </div>
      <div class="card-dark p-4 text-center">
        <div class="font-display text-2xl font-bold text-red-400">{{ users.filter(u => !u.is_active).length }}</div>
        <div class="text-neutral-500 text-xs mt-1">Nonaktif</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import api from '@/services/api'

const toast = useToast()
const users = ref([])
const loading = ref(true)

const formatDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

const toggleUser = async (u) => {
  try {
    await api.post(`/users/${u.id}/toggle`)
    toast.success(u.is_active ? 'User berhasil dinonaktifkan.' : 'User berhasil diaktifkan.')
    u.is_active = !u.is_active
  } catch (err) { toast.error(err.response?.data?.message || 'Gagal mengubah status user.') }
}

onMounted(async () => {
  try {
    const { data } = await api.get('/users')
    users.value = data.data
  } catch {} finally { loading.value = false }
})
</script>
