<template>
  <div class="pt-24 pb-20">
    <Navbar />
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-amber-500 text-sm tracking-widest uppercase">Hubungi Kami</span>
        <h1 class="section-title mt-2 mb-4">Ada Pertanyaan?</h1>
        <div class="divider-gold" />
        <p class="text-neutral-400 max-w-xl mx-auto">Kami siap membantu Anda. Kirim pesan atau kunjungi kami langsung.</p>
      </div>

      <div class="grid md:grid-cols-2 gap-12">
        <!-- Contact form -->
        <div class="card-dark p-8">
          <h2 class="font-display text-xl font-bold text-white mb-6">Kirim Pesan</h2>
          <form @submit.prevent="handleSubmit" class="space-y-5">
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">Nama Lengkap</label>
              <input v-model="form.name" type="text" placeholder="Masukkan nama Anda" class="input-dark" required />
            </div>
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">Email</label>
              <input v-model="form.email" type="email" placeholder="email@example.com" class="input-dark" required />
            </div>
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">No. Telepon</label>
              <input v-model="form.phone" type="tel" placeholder="081234567890" class="input-dark" />
            </div>
            <div>
              <label class="block text-sm text-neutral-400 mb-1.5">Pesan</label>
              <textarea v-model="form.message" rows="4" placeholder="Tulis pesan Anda..." class="input-dark resize-none" required />
            </div>
            <button type="submit" class="btn-gold w-full py-3" :disabled="sending">
              {{ sending ? 'Mengirim...' : 'Kirim Pesan' }}
            </button>
            <p v-if="sent" class="text-emerald-400 text-sm text-center">✓ Pesan berhasil dikirim! Kami akan menghubungi Anda segera.</p>
          </form>
        </div>

        <!-- Info -->
        <div class="space-y-6">
          <div v-for="info in contactInfo" :key="info.title" class="card-dark p-6 hover:border-amber-800/40 transition-all">
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-xl bg-amber-900/30 border border-amber-800/30 flex items-center justify-center shrink-0">
                <span v-html="info.icon" class="text-amber-500 [&>svg]:w-5 [&>svg]:h-5" />
              </div>
              <div>
                <h3 class="font-medium text-white mb-1">{{ info.title }}</h3>
                <p class="text-neutral-400 text-sm leading-relaxed">{{ info.value }}</p>
              </div>
            </div>
          </div>

          <!-- Map placeholder -->
          <div class="card-dark p-6 text-center">
            <div class="h-40 bg-neutral-800 rounded-xl flex items-center justify-center mb-4">
              <div class="text-center">
                <svg class="w-10 h-10 text-amber-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <p class="text-neutral-500 text-sm">Jl. Sudirman No. 88, Jakarta Pusat</p>
              </div>
            </div>
            <a href="https://maps.google.com" target="_blank" class="btn-outline-gold w-full py-2 text-sm text-center block">
              Buka di Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Navbar from '@/components/common/Navbar.vue'
import Footer from '@/components/common/Footer.vue'

const form = ref({ name: '', email: '', phone: '', message: '' })
const sending = ref(false)
const sent = ref(false)

const handleSubmit = async () => {
  sending.value = true
  await new Promise(r => setTimeout(r, 1000))
  sending.value = false
  sent.value = true
  form.value = { name: '', email: '', phone: '', message: '' }
  setTimeout(() => sent.value = false, 5000)
}

const contactInfo = [
  {
    title: 'Alamat',
    value: 'Jl. Sudirman No. 88, Kel. Karet, Kec. Setiabudi, Jakarta Pusat 10250',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
  },
  {
    title: 'Telepon & WhatsApp',
    value: '+62 812-3456-7890 (tersedia 09:00–23:00)',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>'
  },
  {
    title: 'Email',
    value: 'info@aeterna-pool.id',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>'
  },
  {
    title: 'Jam Operasional',
    value: 'Senin – Jumat: 09:00 – 02:00 WIB\nSabtu – Minggu: 09:00 – 03:00 WIB',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  },
]
</script>
