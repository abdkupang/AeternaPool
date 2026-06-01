<template>
  <div class="min-h-screen bg-neutral-950 flex">
    <!-- Left panel -->
    <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-950" />
      <div class="absolute inset-0 opacity-5"
        style="background-image: linear-gradient(rgba(245,158,11,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.3) 1px, transparent 1px); background-size: 50px 50px;" />
      <div class="absolute top-1/3 left-1/3 w-64 h-64 bg-amber-600/10 rounded-full blur-3xl" />
      <div class="relative flex flex-col justify-center p-16 z-10">
        <RouterLink to="/" class="flex items-center gap-3 mb-16">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center">
            <span class="text-white font-display font-bold text-lg">A</span>
          </div>
          <span class="font-display text-2xl font-bold text-white">Aeterna <span class="gold-text">Pool</span></span>
        </RouterLink>
        <h2 class="font-display text-4xl font-bold text-white mb-4">Selamat Datang<br>Kembali</h2>
        <p class="text-neutral-400 leading-relaxed max-w-xs mb-12">Masuk ke akun Anda untuk menikmati kemudahan booking meja bilyard premium kami.</p>
        <div class="space-y-4">
          <div v-for="feat in features" :key="feat" class="flex items-center gap-3 text-sm text-neutral-400">
            <div class="w-6 h-6 rounded-full bg-amber-900/30 border border-amber-800/40 flex items-center justify-center">
              <svg class="w-3 h-3 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            {{ feat }}
          </div>
        </div>
      </div>
    </div>

    <!-- Right panel - form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-8">
      <div class="w-full max-w-md">
        <!-- Mobile logo -->
        <RouterLink to="/" class="flex items-center gap-3 mb-8 lg:hidden">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center">
            <span class="text-white font-display font-bold">A</span>
          </div>
          <span class="font-display text-xl font-bold text-white">Aeterna <span class="gold-text">Pool</span></span>
        </RouterLink>

        <h1 class="font-display text-3xl font-bold text-white mb-2">Masuk</h1>
        <p class="text-neutral-400 text-sm mb-8">Belum punya akun? <RouterLink to="/register" class="text-amber-400 hover:text-amber-300">Daftar sekarang</RouterLink></p>

        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="block text-sm text-neutral-400 mb-1.5">Email</label>
            <input v-model="form.email" type="email" placeholder="email@example.com"
              class="input-dark" :class="errors.email ? 'border-red-500' : ''" required />
            <p v-if="errors.email" class="text-red-400 text-xs mt-1">{{ errors.email }}</p>
          </div>
          <div>
            <label class="block text-sm text-neutral-400 mb-1.5">Password</label>
            <div class="relative">
              <input v-model="form.password" :type="showPass ? 'text' : 'password'" placeholder="Masukkan password"
                class="input-dark pr-12" required />
              <button type="button" @click="showPass = !showPass"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path v-if="!showPass" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path v-if="!showPass" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  <path v-if="showPass" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>

          <p v-if="error" class="text-red-400 text-sm bg-red-900/20 border border-red-900/40 rounded-lg px-4 py-3">{{ error }}</p>

          <button type="submit" class="btn-gold w-full py-3.5 text-base" :disabled="loading">
            <span v-if="loading" class="flex items-center justify-center gap-2">
              <svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              Memproses...
            </span>
            <span v-else>Masuk</span>
          </button>
        </form>

        <!-- Demo credentials -->
        <div class="mt-6 p-4 rounded-xl border border-neutral-800 bg-neutral-900/50">
          <p class="text-neutral-500 text-xs mb-3 font-medium">Demo Akun:</p>
          <div class="space-y-2 text-xs">
            <div class="flex justify-between text-neutral-400">
              <span>Admin:</span><span class="text-neutral-300">admin@aeterna.com / password</span>
            </div>
            <div class="flex justify-between text-neutral-400">
              <span>User:</span><span class="text-neutral-300">budi@example.com / password</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'vue-toastification'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const toast = useToast()

const form = ref({ email: '', password: '' })
const errors = ref({})
const error = ref('')
const loading = ref(false)
const showPass = ref(false)

const features = [
  'Booking meja 24/7 secara online',
  'Pilih tanggal, jam, dan durasi bebas',
  'Pembayaran mudah via transfer bank',
  'Riwayat booking lengkap',
]

const handleLogin = async () => {
  error.value = ''
  errors.value = {}
  loading.value = true
  try {
    const res = await auth.login(form.value)
    if (res.success) {
      toast.success('Login berhasil! Selamat datang.')
      const redirect = route.query.redirect
      if (redirect) return router.push(redirect)
      router.push(res.data.user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard')
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Login gagal. Coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>
