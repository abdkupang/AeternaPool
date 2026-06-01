<template>
  <div>
    <Navbar />

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
      <!-- Background -->
      <div class="absolute inset-0 bg-neutral-950">
        <div class="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950" />
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl" />
        <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-800/5 rounded-full blur-3xl" />
        <!-- Grid pattern -->
        <div class="absolute inset-0 opacity-5"
          style="background-image: linear-gradient(rgba(245,158,11,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.3) 1px, transparent 1px); background-size: 60px 60px;" />
      </div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-800/50 bg-amber-900/20 text-amber-400 text-sm font-body mb-8 animate-fade-in">
          <span class="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
          Premium Billiard Club · Jakarta
        </div>

        <!-- Title -->
        <h1 class="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-slide-up leading-tight">
          Rasakan<br><span class="gold-text">Aeterna Pool</span>
        </h1>

        <p class="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body animate-fade-in leading-relaxed">
          Pengalaman bilyard premium dalam atmosfer eksklusif. Meja berkualitas internasional, fasilitas mewah, dan sistem booking yang mudah hanya dalam genggaman Anda.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <RouterLink to="/register" class="btn-gold px-8 py-4 text-base">
            Mulai Booking Sekarang
          </RouterLink>
          <RouterLink to="/tables" class="btn-outline-gold px-8 py-4 text-base">
            Lihat Meja Kami
          </RouterLink>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-20 pt-10 border-t border-neutral-800">
          <div v-for="stat in stats" :key="stat.label" class="text-center">
            <div class="font-display text-3xl font-bold gold-text">{{ stat.value }}</div>
            <div class="text-neutral-500 text-xs mt-1 font-body">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
      </div>
    </section>

    <!-- About Section -->
    <section class="py-24 bg-neutral-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span class="text-amber-500 text-sm font-body font-medium tracking-widest uppercase">Tentang Kami</span>
            <h2 class="section-title mt-3 mb-6">Klub Bilyard<br>Paling Premium di Jakarta</h2>
            <p class="text-neutral-400 leading-relaxed mb-6">
              Aeterna Pool hadir sebagai destinasi bilyard premium yang menggabungkan kualitas permainan kelas dunia dengan pengalaman bermain yang tak tertandingi. Berlokasi strategis di pusat Jakarta, kami menyediakan atmosfer yang elegan dan eksklusif.
            </p>
            <p class="text-neutral-400 leading-relaxed mb-8">
              Dengan 8 meja berkualitas tinggi mulai dari standar hingga tournament-grade, setiap kunjungan ke Aeterna Pool adalah pengalaman yang tak terlupakan.
            </p>
            <div class="grid grid-cols-2 gap-4">
              <div v-for="feat in features" :key="feat" class="flex items-center gap-2 text-sm text-neutral-300">
                <svg class="w-4 h-4 text-amber-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                {{ feat }}
              </div>
            </div>
          </div>
          <div class="relative">
            <div class="aspect-square rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-700 flex items-center justify-center overflow-hidden">
              <!-- Decorative billiard table SVG -->
              <svg viewBox="0 0 400 300" class="w-4/5 opacity-60">
                <rect x="20" y="20" width="360" height="260" rx="16" fill="#1a1a1a" stroke="#d97706" stroke-width="8"/>
                <rect x="50" y="50" width="300" height="200" rx="4" fill="#0f4c2e"/>
                <!-- Pockets -->
                <circle cx="50" cy="50" r="12" fill="#0a0a0a"/>
                <circle cx="200" cy="50" r="10" fill="#0a0a0a"/>
                <circle cx="350" cy="50" r="12" fill="#0a0a0a"/>
                <circle cx="50" cy="250" r="12" fill="#0a0a0a"/>
                <circle cx="200" cy="250" r="10" fill="#0a0a0a"/>
                <circle cx="350" cy="250" r="12" fill="#0a0a0a"/>
                <!-- Center line -->
                <line x1="200" y1="55" x2="200" y2="245" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
                <circle cx="200" cy="150" r="40" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
                <!-- Balls -->
                <circle cx="280" cy="150" r="8" fill="#f59e0b"/>
                <circle cx="260" cy="135" r="8" fill="white"/>
                <circle cx="260" cy="165" r="8" fill="#dc2626"/>
                <circle cx="240" cy="150" r="8" fill="#2563eb"/>
                <circle cx="150" cy="150" r="8" fill="white" stroke="#d97706" stroke-width="2"/>
              </svg>
            </div>
            <div class="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-2xl shadow-amber-900/50">
              <div class="text-center">
                <div class="font-display text-3xl font-bold text-white">8</div>
                <div class="text-amber-100 text-xs">Meja Premium</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tables Gallery -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span class="text-amber-500 text-sm font-body font-medium tracking-widest uppercase">Koleksi Meja</span>
        <h2 class="section-title mt-3">Pilihan Meja Terbaik</h2>
        <div class="divider-gold" />
        <p class="text-neutral-400 max-w-xl mx-auto">Dari meja standar hingga tournament-grade, kami menyediakan pilihan yang sempurna untuk setiap pemain.</p>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
        <div v-for="table in tableTypes" :key="table.type"
          class="card-dark p-8 text-center group hover:border-amber-800/50 transition-all duration-300 hover:-translate-y-1">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br mx-auto mb-6 flex items-center justify-center"
            :class="table.gradient">
            <span class="text-2xl">🎱</span>
          </div>
          <h3 class="font-display text-xl font-bold text-white mb-2">{{ table.name }}</h3>
          <p class="text-neutral-400 text-sm mb-6">{{ table.desc }}</p>
          <div class="text-2xl font-display font-bold gold-text mb-1">{{ table.price }}</div>
          <div class="text-neutral-500 text-xs">per jam</div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="py-24 bg-neutral-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span class="text-amber-500 text-sm font-body font-medium tracking-widest uppercase">Harga</span>
        <h2 class="section-title mt-3">Harga Transparan & Terjangkau</h2>
        <div class="divider-gold" />
      </div>

      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
        <div v-for="(plan, i) in plans" :key="plan.name"
          class="relative card-dark p-8 flex flex-col transition-all duration-300 hover:-translate-y-1"
          :class="i === 1 ? 'border-amber-700/50 ring-1 ring-amber-700/30' : ''">
          <div v-if="i === 1" class="absolute -top-3 left-1/2 -translate-x-1/2">
            <span class="bg-gradient-to-r from-amber-500 to-amber-700 text-white text-xs font-medium px-3 py-1 rounded-full">Terpopuler</span>
          </div>
          <h3 class="font-display text-xl font-bold text-white mb-1">{{ plan.name }}</h3>
          <div class="text-3xl font-display font-bold gold-text mb-1">{{ plan.price }}</div>
          <div class="text-neutral-500 text-xs mb-6">per jam</div>
          <ul class="space-y-3 flex-1">
            <li v-for="f in plan.features" :key="f" class="flex items-center gap-2 text-sm text-neutral-300">
              <svg class="w-4 h-4 text-amber-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              {{ f }}
            </li>
          </ul>
          <RouterLink to="/register" class="mt-8 btn-gold w-full text-center">Booking</RouterLink>
        </div>
      </div>
    </section>

    <!-- How to Book -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span class="text-amber-500 text-sm font-body font-medium tracking-widest uppercase">Cara Booking</span>
        <h2 class="section-title mt-3">Mudah & Cepat</h2>
        <div class="divider-gold" />
      </div>
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
        <div v-for="(step, i) in steps" :key="step.title" class="text-center relative">
          <div v-if="i < steps.length - 1" class="hidden md:block absolute top-8 left-1/2 w-full h-px bg-gradient-to-r from-amber-800/50 to-transparent" />
          <div class="relative w-16 h-16 rounded-2xl bg-neutral-900 border border-amber-800/50 flex items-center justify-center mx-auto mb-4">
            <span class="font-display text-2xl font-bold gold-text">{{ i + 1 }}</span>
          </div>
          <h4 class="font-display font-bold text-white mb-2">{{ step.title }}</h4>
          <p class="text-neutral-400 text-sm">{{ step.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-24 bg-neutral-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span class="text-amber-500 text-sm font-body font-medium tracking-widest uppercase">Testimoni</span>
        <h2 class="section-title mt-3">Kata Mereka</h2>
        <div class="divider-gold" />
      </div>
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
        <div v-for="t in testimonials" :key="t.name" class="card-dark p-6 hover:border-amber-800/40 transition-all">
          <div class="flex gap-1 mb-4">
            <svg v-for="i in 5" :key="i" class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <p class="text-neutral-300 text-sm leading-relaxed mb-4">"{{ t.text }}"</p>
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white text-sm font-bold">
              {{ t.name.charAt(0) }}
            </div>
            <div>
              <div class="text-white text-sm font-medium">{{ t.name }}</div>
              <div class="text-neutral-500 text-xs">{{ t.role }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-neutral-950 to-neutral-950" />
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl" />
      <div class="relative max-w-3xl mx-auto px-4 text-center">
        <h2 class="font-display text-4xl md:text-5xl font-bold text-white mb-6">Siap untuk Bermain?</h2>
        <p class="text-neutral-400 text-lg mb-10">Daftar sekarang dan dapatkan pengalaman bilyard terbaik di Jakarta. Booking mudah, bayar mudah, main seru!</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink to="/register" class="btn-gold px-10 py-4 text-base">Daftar & Booking Sekarang</RouterLink>
          <RouterLink to="/contact" class="btn-outline-gold px-10 py-4 text-base">Hubungi Kami</RouterLink>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
import Navbar from '@/components/common/Navbar.vue'
import Footer from '@/components/common/Footer.vue'

const stats = [
  { value: '8+', label: 'Meja Premium' },
  { value: '500+', label: 'Pelanggan Puas' },
  { value: '5★', label: 'Rating Kami' },
]

const features = [
  'AC sentral 24 jam', 'Ruangan VIP privat', 'Parkir gratis', 'CCTV keamanan',
  'Wi-Fi gratis', 'Snack & minuman', 'Pencahayaan profesional', 'Toilet bersih'
]

const tableTypes = [
  { type: 'standard', name: 'Meja Standar', price: 'Rp 30.000', gradient: 'from-neutral-700 to-neutral-800', desc: 'Cocok untuk permainan kasual dan pemula. Dilengkapi peralatan lengkap.' },
  { type: 'vip', name: 'Meja VIP', price: 'Rp 75.000', gradient: 'from-amber-700 to-amber-900', desc: 'Ruangan privat eksklusif dengan fasilitas premium dan pelayanan khusus.' },
  { type: 'tournament', name: 'Meja Tournament', price: 'Rp 120.000', gradient: 'from-amber-500 to-amber-700', desc: 'Standar kompetisi internasional. Untuk pemain serius dan profesional.' },
]

const plans = [
  { name: 'Standar', price: 'Rp 30.000', features: ['Stik 2 buah', 'Papan skor manual', 'AC', 'Pencahayaan LED', 'Wi-Fi gratis'] },
  { name: 'VIP', price: 'Rp 75.000', features: ['Stik premium 4 buah', 'Ruangan privat', 'Sofa & mini bar', 'AC individual', 'Pencahayaan dimmer', 'Pelayanan khusus'] },
  { name: 'Tournament', price: 'Rp 120.000', features: ['Stik tournament', 'Standar kompetisi', 'Papan skor digital', 'Kamera HD', 'Pencahayaan profesional', 'Prioritas booking'] },
]

const steps = [
  { title: 'Daftar Akun', desc: 'Buat akun gratis dalam beberapa menit.' },
  { title: 'Pilih Meja', desc: 'Pilih tipe meja dan cek ketersediaan.' },
  { title: 'Tentukan Jadwal', desc: 'Pilih tanggal, jam, dan durasi main.' },
  { title: 'Bayar & Main!', desc: 'Upload bukti transfer dan konfirmasi.' },
]

const testimonials = [
  { name: 'Rizky Pratama', role: 'Member Premium', text: 'Meja VIP-nya luar biasa! Suasana eksklusif banget, cocok buat nongkrong sambil main bilyard. Booking onlinenya super gampang.' },
  { name: 'Anisa Wijaya', role: 'Pelanggan Setia', text: 'Sudah 6 bulan jadi pelanggan. Mejanya selalu bersih, stiknya berkualitas, dan petugasnya ramah. Highly recommended!' },
  { name: 'Dodi Hartono', role: 'Pemain Tournament', text: 'Meja tournament-nya standar internasional. Saya latihan di sini setiap minggu untuk persiapan kompetisi. Terbaik di Jakarta!' },
]
</script>
