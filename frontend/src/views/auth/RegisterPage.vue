<template>
  <div class="min-h-screen bg-neutral-950 flex items-center justify-center p-6">
    <div class="w-full max-w-md">
      <RouterLink to="/" class="flex items-center gap-3 mb-8">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center">
          <span class="text-white font-display font-bold">A</span>
        </div>
        <span class="font-display text-xl font-bold text-white">Aeterna <span class="gold-text">Pool</span></span>
      </RouterLink>

      <div class="card-dark p-8">
        <h1 class="font-display text-3xl font-bold text-white mb-2">Daftar Akun</h1>
        <p class="text-neutral-400 text-sm mb-8">Sudah punya akun? <RouterLink to="/login" class="text-amber-400 hover:text-amber-300">Masuk di sini</RouterLink></p>

        <form @submit.prevent="handleRegister" class="space-y-5">
          <div>
            <label class="block text-sm text-neutral-400 mb-1.5">Nama Lengkap</label>
            <input v-model="form.name" type="text" placeholder="Masukkan nama lengkap" class="input-dark" required minlength="3" />
            <p v-if="errors.name" class="text-red-400 text-xs mt-1">{{ errors.name }}</p>
          </div>
          <div>
            <label class="block text-sm text-neutral-400 mb-1.5">Email</label>
            <input v-model="form.email" type="email" placeholder="email@example.com" class="input-dark" required />
            <p v-if="errors.email" class="text-red-400 text-xs mt-1">{{ errors.email }}</p>
          </div>
          <div>
            <label class="block text-sm text-neutral-400 mb-1.5">No. Telepon <span class="text-neutral-600">(opsional)</span></label>
            <input v-model="form.phone" type="tel" placeholder="081234567890" class="input-dark" />
          </div>
          <div>
            <label class="block text-sm text-neutral-400 mb-1.5">Password</label>
            <div class="relative">
              <input v-model="form.password" :type="showPass ? 'text' : 'password'" placeholder="Min. 8 karakter"
                class="input-dark pr-12" required minlength="8" />
              <button type="button" @click="showPass = !showPass"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path v-if="!showPass" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  <path v-if="showPass" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>
          <div>
            <label class="block text-sm text-neutral-400 mb-1.5">Konfirmasi Password</label>
            <input v-model="form.confirm_password" :type="showPass ? 'text' : 'password'" placeholder="Ulangi password"
              class="input-dark" required />
            <p v-if="errors.confirm_password" class="text-red-400 text-xs mt-1">{{ errors.confirm_password }}</p>
          </div>

          <p v-if="error" class="text-red-400 text-sm bg-red-900/20 border border-red-900/40 rounded-lg px-4 py-3">{{ error }}</p>

          <button type="submit" class="btn-gold w-full py-3.5 text-base" :disabled="loading">
            <span v-if="loading" class="flex items-center justify-center gap-2">
              <svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              Mendaftar...
            </span>
            <span v-else>Buat Akun Gratis</span>
          </button>

          <p class="text-neutral-600 text-xs text-center">
            Dengan mendaftar, Anda menyetujui syarat & ketentuan penggunaan layanan Aeterna Pool.
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'vue-toastification'

const router = useRouter()
const auth = useAuthStore()
const toast = useToast()

const form = ref({ name: '', email: '', phone: '', password: '', confirm_password: '' })
const errors = ref({})
const error = ref('')
const loading = ref(false)
const showPass = ref(false)

const validate = () => {
  errors.value = {}
  if (form.value.name.trim().length < 3) errors.value.name = 'Nama minimal 3 karakter'
  if (form.value.password.length < 8) errors.value.password = 'Password minimal 8 karakter'
  if (form.value.password !== form.value.confirm_password) errors.value.confirm_password = 'Password tidak cocok'
  return !Object.keys(errors.value).length
}

const handleRegister = async () => {
  if (!validate()) return
  error.value = ''
  loading.value = true
  try {
    const { confirm_password, ...payload } = form.value
    const res = await auth.register(payload)
    if (res.success) {
      toast.success('Akun berhasil dibuat! Selamat datang.')
      router.push('/user/dashboard')
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Registrasi gagal. Coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>
