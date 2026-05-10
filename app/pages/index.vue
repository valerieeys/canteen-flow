<script setup>
import { computed, ref } from 'vue'

const route = useRoute()

// Capture table number from URL query (e.g., ?table=05)
const tableNumber = computed(() => route.query.table || '')

// Categories for filter
const categories = ['Semua', 'Makanan', 'Minuman', 'Cemilan']
const selectedCategory = ref('Semua')

// Expanded mock data
const stalls = ref([
  {
    id: 1,
    name: 'Ayam Geprek Bu Rum',
    category: 'Makanan',
    rating: 4.8,
    prepTime: '10-15 min',
    image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&w=500&q=80',
    is_active: true,
    tag: 'Trending 🔥'
  },
  {
    id: 2,
    name: 'Kopi Kenangan Senja',
    category: 'Minuman',
    rating: 4.9,
    prepTime: '5 min',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80',
    is_active: true,
    tag: 'Top Rated ⭐'
  },
  {
    id: 3,
    name: 'Seblak Mercon Aa',
    category: 'Cemilan',
    rating: 4.5,
    prepTime: '15-20 min',
    image: 'https://images.unsplash.com/photo-1626804475297-41609ea004eb?auto=format&fit=crop&w=500&q=80',
    is_active: false
  },
  {
    id: 4,
    name: 'Nasi Goreng Gila',
    category: 'Makanan',
    rating: 4.7,
    prepTime: '10-15 min',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80',
    is_active: true
  },
  {
    id: 5,
    name: 'Es Jeruk Segar',
    category: 'Minuman',
    rating: 4.6,
    prepTime: '5 min',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=500&q=80',
    is_active: true
  }
])

const filteredStalls = computed(() => {
  if (selectedCategory.value === 'Semua') return stalls.value
  return stalls.value.filter(stall => stall.category === selectedCategory.value)
})
</script>

<template>
  <div class="min-h-screen bg-[#F9FAFB] pb-24 font-sans">
    
    <header class="bg-gradient-to-br from-[#FF865E] to-[#f45c2c] rounded-b-[2.5rem] p-6 pb-20 pt-12 text-white relative shadow-sm">
      <div class="max-w-7xl mx-auto flex justify-between items-center"> <div>
          <h1 class="text-3xl md:text-4xl font-bold tracking-tight">Selamat Makan!</h1>
          <p class="text-white/80 text-sm mt-1 font-medium">Mau pesan apa hari ini?</p>
        </div>
        
        <div v-if="tableNumber" class="mt-1 bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Table {{ tableNumber }}
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto relative px-5 -mt-8 z-10 mb-8">
      <div class="relative group max-w-2xl mx-auto">
        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg class="h-5 w-5 text-gray-400 group-focus-within:text-[#FF865E] transition-colors" viewBox="0 0 20 20" fill="currentColor">
             <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
          </svg>
        </div>
        <input type="text" class="block w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-[#FF865E]/20 shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all text-sm font-medium" placeholder="Cari makanan atau minuman favoritmu...">
      </div>
    </div>

    <div class="max-w-7xl mx-auto">
      
      <div class="px-5 mb-8 overflow-x-auto hide-scrollbar">
        <div class="flex gap-3 justify-center sm:justify-start">
          <button 
            v-for="cat in categories" 
            :key="cat"
            @click="selectedCategory = cat"
            :class="[
              'px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all active:scale-95 duration-200',
              selectedCategory === cat 
                ? 'bg-[#FF865E] text-white shadow-lg shadow-[#FF865E]/30' 
                : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
            ]"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <main class="px-5">
        <h2 class="text-xl font-bold text-gray-800 mb-6 tracking-tight">Kantin Pilihan</h2>

        <div v-if="filteredStalls.length === 0" class="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
          <span class="text-gray-300 block mb-4 text-6xl">🍱</span>
          <h3 class="text-lg font-bold text-gray-700">Oops, Kategori Kosong</h3>
          <p class="text-sm text-gray-500 mt-1">Coba eksplor kategori makanan lainnya ya!</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          <template v-for="stall in filteredStalls" :key="stall.id">
            
            <NuxtLink 
              v-if="stall.is_active" 
              :to="`/stall/${stall.id}`" 
              class="group flex flex-col bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div class="aspect-square relative w-full overflow-hidden bg-gray-100">
                <img :src="stall.image" :alt="stall.name" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                
                <div v-if="stall.tag" class="absolute top-3 left-3 bg-[#FFD93D] text-[#7A5B0B] text-[10px] uppercase font-extrabold tracking-widest px-2.5 py-1 rounded-lg shadow-md">
                  {{ stall.tag }}
                </div>
              </div>
              
              <div class="p-4 flex flex-col flex-grow">
                <h3 class="font-bold text-gray-900 text-sm md:text-base leading-tight line-clamp-1 mb-1">{{ stall.name }}</h3>
                <p class="text-[11px] font-medium text-gray-400 mb-3">{{ stall.category }}</p>
                
                <div class="mt-auto flex items-center justify-between text-xs font-bold">
                  <div class="flex items-center gap-1 text-gray-700">
                    <span class="text-yellow-400 text-sm">★</span>
                    <span>{{ stall.rating }}</span>
                  </div>
                  <div class="flex items-center gap-1.5 text-gray-400 font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {{ stall.prepTime }}
                  </div>
                </div>
              </div>
            </NuxtLink>

            <div v-else class="flex flex-col bg-white rounded-[2rem] overflow-hidden border border-gray-100 relative grayscale opacity-80 shadow-sm">
              <div class="aspect-square relative w-full bg-gray-200">
                <img :src="stall.image" :alt="stall.name" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-black/40 flex items-center justify-center p-4">
                  <span class="bg-white/90 text-gray-900 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl shadow-2xl">Tutup Sementara</span>
                </div>
              </div>
              
              <div class="p-4 flex flex-col flex-grow">
                <h3 class="font-bold text-gray-900 text-sm leading-tight line-clamp-1 mb-1">{{ stall.name }}</h3>
                <p class="text-[11px] text-gray-400">{{ stall.category }}</p>
              </div>
            </div>

          </template>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Mempercantik transisi hover */
.group:hover img {
  filter: brightness(0.9);
}
</style>