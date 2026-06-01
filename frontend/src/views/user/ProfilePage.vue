<template>
  <div class="max-w-2xl mx-auto space-y-6 animate-fade-in">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Profil Saya</h1>
      <p class="text-neutral-400 text-sm mt-1">Kelola informasi akun Anda.</p>
    </div>

    <!-- Profile card -->
    <div class="card-dark p-8">
      <div class="flex items-center gap-6 mb-8">
        <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-3xl font-display font-bold text-white shadow-xl shadow-amber-900/40">
          {{ auth.user?.name?.charAt(0)?.toUpperCase() }}
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-white">{{ auth.user?.name }}</h2>
          <p class="text-neutral-400 text-sm">{{ auth.user?.email }}</p>
          <span class="badge-status mt-2 bg-amber-900/30 text-amber-400">Member</span>
        </div>
      </div>

      <form @submit.prevent="handleUpdateProfile" class="space-y-5">
        <div>
          <label class="block text-sm text-neutral-400 mb-1.5">Nama Lengkap</label>
          <input v-model="form.name" type="text" class="input-dark" required minlength="3" />
        </div>
        <div>
          <label class="block text-sm text-neutral-400 mb-1.5">Email <span class="text-neutral-600">(tidak dapat diubah)</span></label>
          <input :value="auth.user?.email" type="email" class="input-dark opacity-50 cursor-not-allowed" disabled />
        </div>
        <div>
          <label class="block text-sm text-neutral-400 mb-1.5">No. Telepon</label>
          <input v-model="form.phone" type="tel" placeholder="081234567890" class="input-dark" />
        </div>
        <div class="flex justify-end">
          <button type="submit" class="btn-gold px-8 py-2.5" :disabled="saving">
            {{ saving ? 'Menyimpan...' : 'Simpan Perubahan' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Change password -->
    <div class="card-dark p-8">
      <h3 class="font-display text-lg font-bold text-white mb-6">Ubah Password</h3>
      <form @submit.prevent="handleChangePassword" class="space-y-5">
        <div>
          <label class="block text-sm text-neutral-400 mb-1.5">Password Lama</label>
          <input v-model="pwForm.current_password" type="password" class="input-dark" required />
        </div>
        <div>
          <label class="block text-sm text-neutral-400 mb-1.5">Password Baru</label>
          <input v-model="pwForm.new_password" type="password" class="input-dark" required minlength="8" />
        </div>
        <div>
          <label class="block text-sm text-neutral-400 mb-1.5">Konfirmasi Password Baru</label>
          <input v-model="pwForm.confirm_password" type="password" class="input-dark" required />
          <p v-if="pwError" class="text-red-400 text-xs mt-1">{{ pwError }}</p>
        </div>
        <div class="flex justify-end">
          <button type="submit" class="btn-outline-gold px-8 py-2.5" :disabled="changingPw">
            {{ changingPw ? 'Memproses...' : 'Ubah Password' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Danger zone -->
    <div class="card-dark p-6 border-red-900/30">
      <h3 class="font-medium text-white mb-2">Keluar Akun</h3>
      <p class="text-neutral-500 text-sm mb-4">Anda akan keluar dari semua sesi aktif.</p>
      <button @click="handleLogout" class="px-6 py-2.5 rounded-lg border border-red-800 text-red-400 hover:bg-red-900/20 text-sm transition-all">
        Keluar dari Akun
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'vue-toastification'
import api from '@/services/api'

const auth = useAuthStore()
const router = useRouter()
const toast = useToast()
const saving = ref(false)
const changingPw = ref(false)
const pwError = ref('')

const form = ref({ name: '', phone: '' })
const pwForm = ref({ current_password: '', new_password: '', confirm_password: '' })

onMounted(() => {
  form.value.name = auth.user?.name || ''
  form.value.phone = auth.user?.phone || ''
})

const handleUpdateProfile = async () => {
  saving.value = true
  try {
    await auth.updateProfile(form.value)
    toast.success('Profil berhasil diperbarui!')
  } catch (err) {
    toast.error(err.response?.data?.message || 'Gagal memperbarui profil.')
  } finally { saving.value = false }
}

const handleChangePassword = async () => {
  pwError.value = ''
  if (pwForm.value.new_password !== pwForm.value.confirm_password) {
    pwError.value = 'Password baru tidak cocok'
    return
  }
  changingPw.value = true
  try {
    await api.put('/auth/change-password', {
      current_password: pwForm.value.current_password,
      new_password: pwForm.value.new_password,
    })
    toast.success('Password berhasil diubah!')
    pwForm.value = { current_password: '', new_password: '', confirm_password: '' }
  } catch (err) {
    pwError.value = err.response?.data?.message || 'Gagal mengubah password.'
  } finally { changingPw.value = false }
}

const handleLogout = () => { auth.logout(); router.push('/') }
</script>
