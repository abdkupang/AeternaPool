<template>
  <div class="pt-24 pb-20">
    <Navbar />
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Hero -->
      <div class="text-center mb-20">
        <span class="text-amber-500 text-sm tracking-widest uppercase">Tentang Kami</span>
        <h1 class="section-title mt-2 mb-4">Kisah di Balik<br><span class="gold-text">Aeterna Pool</span></h1>
        <div class="divider-gold" />
        <p class="text-neutral-400 max-w-2xl mx-auto leading-relaxed">
          Lahir dari kecintaan mendalam terhadap olahraga bilyard, Aeterna Pool hadir sebagai sanctuary bagi para pecinta bilyard yang menginginkan pengalaman bermain premium di Jakarta.
        </p>
      </div>

      <!-- Story -->
      <div class="grid md:grid-cols-2 gap-16 items-center mb-24">
        <div class="space-y-6 text-neutral-400 leading-relaxed">
          <p>Didirikan pada tahun 2020, Aeterna Pool bermula dari sebuah visi sederhana: menciptakan tempat di mana para pemain bilyard dari semua level bisa menikmati permainan dalam lingkungan yang nyaman, elegan, dan profesional.</p>
          <p>Nama "Aeterna" berasal dari bahasa Latin yang berarti "abadi" — sebuah refleksi dari komitmen kami untuk memberikan pengalaman tak terlupakan yang terus dikenang oleh setiap pelanggan.</p>
          <p>Hari ini, kami bangga melayani lebih dari 500 pelanggan setia setiap bulannya, dengan 8 meja premium yang terawat sempurna dan tim staf profesional yang berdedikasi penuh.</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div v-for="stat in stats" :key="stat.label" class="card-dark p-6 text-center">
            <div class="font-display text-4xl font-bold gold-text mb-2">{{ stat.value }}</div>
            <div class="text-neutral-400 text-sm">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <!-- Values -->
      <div class="mb-24">
        <div class="text-center mb-12">
          <h2 class="section-title mb-3">Nilai Kami</h2>
          <div class="divider-gold" />
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="val in values" :key="val.title" class="card-dark p-8 text-center hover:border-amber-800/40 transition-all">
            <div class="text-4xl mb-4">{{ val.icon }}</div>
            <h3 class="font-display text-lg font-bold text-white mb-3">{{ val.title }}</h3>
            <p class="text-neutral-400 text-sm leading-relaxed">{{ val.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Team -->
      <div>
        <div class="text-center mb-12">
          <h2 class="section-title mb-3">Tim Kami</h2>
          <div class="divider-gold" />
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="member in team" :key="member.name" class="card-dark p-6 text-center hover:border-amber-800/40 transition-all">
            <div class="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-amber-800 flex items-center justify-center mx-auto mb-4 text-3xl">
              {{ member.emoji }}
            </div>
            <h3 class="font-display text-lg font-bold text-white">{{ member.name }}</h3>
            <p class="text-amber-500 text-sm mb-3">{{ member.role }}</p>
            <p class="text-neutral-400 text-xs leading-relaxed">{{ member.bio }}</p>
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

const stats = [
  { value: '2020', label: 'Tahun Berdiri' },
  { value: '8', label: 'Meja Premium' },
  { value: '500+', label: 'Pelanggan/Bulan' },
  { value: '5★', label: 'Rating Google' },
]

const values = [
  { icon: '🏆', title: 'Kualitas Premium', desc: 'Kami tidak pernah berkompromi dengan kualitas. Setiap meja dirawat dengan standar internasional.' },
  { icon: '🤝', title: 'Pelayanan Tulus', desc: 'Tim kami terlatih untuk memberikan pengalaman terbaik dengan senyum dan keramahan yang tulus.' },
  { icon: '🔒', title: 'Kepercayaan', desc: 'Transparansi harga, sistem booking yang jujur, dan lingkungan bermain yang aman adalah prioritas kami.' },
]

const team = [
  { emoji: '👨‍💼', name: 'Hendra Kusuma', role: 'Founder & CEO', bio: 'Pecinta bilyard sejak 2005 dengan pengalaman 15 tahun di industri hiburan premium.' },
  { emoji: '👩‍💻', name: 'Ratna Dewi', role: 'Operations Manager', bio: 'Memastikan setiap kunjungan Anda ke Aeterna Pool berjalan sempurna tanpa hambatan.' },
  { emoji: '🎱', name: 'Budi Santoso', role: 'Head of Table Maintenance', bio: 'Ahli bilyard bersertifikat internasional yang menjaga setiap meja dalam kondisi prima.' },
]
</script>
