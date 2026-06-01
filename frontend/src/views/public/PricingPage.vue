<template>
  <div class="pt-24 pb-20">
    <Navbar />
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-amber-500 text-sm tracking-widest uppercase">Harga</span>
        <h1 class="section-title mt-2 mb-4">Daftar Harga</h1>
        <div class="divider-gold" />
        <p class="text-neutral-400 max-w-xl mx-auto">Harga transparan tanpa biaya tersembunyi. Bayar sesuai durasi bermain Anda.</p>
      </div>

      <div class="grid md:grid-cols-3 gap-6 mb-16">
        <div v-for="(plan, i) in plans" :key="plan.name"
          class="relative card-dark p-8 flex flex-col hover:-translate-y-1 transition-all duration-300"
          :class="i === 1 ? 'border-amber-700/50 ring-1 ring-amber-700/30' : ''">
          <div v-if="i === 1" class="absolute -top-3 left-1/2 -translate-x-1/2">
            <span class="bg-gradient-to-r from-amber-500 to-amber-700 text-white text-xs px-3 py-1 rounded-full">Terpopuler</span>
          </div>
          <div class="w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-2xl" :class="plan.iconBg">🎱</div>
          <h3 class="font-display text-xl font-bold text-white mb-1">{{ plan.name }}</h3>
          <div class="text-3xl font-display font-bold gold-text mb-1">{{ plan.price }}</div>
          <div class="text-neutral-500 text-xs mb-6">per jam</div>
          <ul class="space-y-3 flex-1 mb-8">
            <li v-for="f in plan.features" :key="f" class="flex items-start gap-2 text-sm text-neutral-300">
              <svg class="w-4 h-4 text-amber-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              {{ f }}
            </li>
          </ul>
          <RouterLink to="/register" class="btn-gold w-full text-center py-3">Booking Sekarang</RouterLink>
        </div>
      </div>

      <!-- Additional info -->
      <div class="card-dark p-8 mb-8">
        <h3 class="font-display text-xl font-bold text-white mb-6">Informasi Tambahan</h3>
        <div class="grid md:grid-cols-2 gap-6 text-sm text-neutral-400">
          <div v-for="info in additionalInfo" :key="info.title">
            <h4 class="text-white font-medium mb-2">{{ info.title }}</h4>
            <p>{{ info.desc }}</p>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '@/components/common/Navbar.vue'
import Footer from '@/components/common/Footer.vue'

const plans = [
  {
    name: 'Standar', price: 'Rp 30.000', iconBg: 'bg-neutral-800',
    features: ['Stik bilyard 2 buah','Papan skor manual','AC sentral','Pencahayaan LED','Wi-Fi gratis','Minimum 1 jam']
  },
  {
    name: 'VIP', price: 'Rp 75.000', iconBg: 'bg-amber-900/40',
    features: ['Stik premium 4 buah','Ruangan privat','Sofa nyaman','Mini bar','AC individual','Pencahayaan dimmer','Pelayanan khusus']
  },
  {
    name: 'Tournament', price: 'Rp 120.000', iconBg: 'bg-amber-800/40',
    features: ['Stik tournament kelas A','Standar kompetisi internasional','Papan skor digital','Kamera HD','Pencahayaan profesional','Prioritas booking']
  },
]

const additionalInfo = [
  { title: 'Jam Operasional', desc: 'Senin–Jumat: 09:00–02:00 WIB | Sabtu–Minggu: 09:00–03:00 WIB' },
  { title: 'Metode Pembayaran', desc: 'Transfer bank BCA, Mandiri, BNI, BRI. Bukti transfer wajib diupload.' },
  { title: 'Minimal Booking', desc: 'Minimal durasi booking adalah 1 jam. Perpanjangan bisa langsung di tempat.' },
  { title: 'Kebijakan Pembatalan', desc: 'Pembatalan maksimal 2 jam sebelum jam bermain. Refund diproses 3-5 hari kerja.' },
]
</script>
