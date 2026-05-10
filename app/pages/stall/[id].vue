<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '~/stores/cart'

const route = useRoute()
const stallId = route.params.id

const cart = useCartStore()

// Mock detail data for the Stall
const stallName = ref('Ayam Geprek Bu Rum')

// Category state
const activeCategory = ref('Makanan')
const categories = ['Makanan', 'Minuman']

// Mock Menu Data
const menu = ref([
  { id: 101, name: 'Ayam Geprek Level 1-5', price: 15000, category: 'Makanan', isAvailable: true, image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&w=200&q=80' },
  { id: 102, name: 'Nasi Putih', price: 4000, category: 'Makanan', isAvailable: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=200&q=80' },
  { id: 103, name: 'Es Teh Manis', price: 5000, category: 'Minuman', isAvailable: true, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=200&q=80' },
  { id: 104, name: 'Es Jeruk', price: 6000, category: 'Minuman', isAvailable: false, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=200&q=80' }
])

const filteredMenu = computed(() => menu.value.filter(item => item.category === activeCategory.value))

// Modal handling
const showModal = ref(false)
const pendingItem = ref(null)

function getItemQuantity(itemId) {
  const item = cart.items.find(i => i.id === itemId)
  return item ? item.quantity : 0
}

function handleAdd(item) {
  const success = cart.addToCart(item, stallId)
  if (!success) {
    pendingItem.value = item
    showModal.value = true
  }
}

function handleRemove(itemId) {
  cart.removeFromCart(itemId)
}

function confirmChangeStall() {
  cart.clearCart()
  if (pendingItem.value) {
    cart.addToCart(pendingItem.value, stallId)
  }
  closeModal()
}

function closeModal() {
  showModal.value = false
  pendingItem.value = null
}

const formatPrice = (price) => new Intl.NumberFormat('id-ID').format(price)
</script>

<template>
  <div class="min-h-screen bg-[#F9FAFB] pb-32 font-sans">
    
    <header class="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center justify-between py-4">
          <NuxtLink to="/" class="p-2 -ml-2 text-gray-800 hover:bg-gray-50 rounded-full transition-all active:scale-90">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </NuxtLink>
          <h1 class="text-lg font-bold text-gray-900 tracking-tight">{{ stallName }}</h1>
          <div class="w-10"></div> </div>

        <div class="flex gap-8 overflow-x-auto hide-scrollbar">
          <button 
            v-for="cat in categories" 
            :key="cat"
            @click="activeCategory = cat"
            class="pb-3 text-sm font-bold transition-all relative whitespace-nowrap"
            :class="activeCategory === cat ? 'text-[#FF865E]' : 'text-gray-400'"
          >
            {{ cat }}
            <div v-if="activeCategory === cat" class="absolute bottom-0 left-0 w-full h-[3px] bg-[#FF865E] rounded-t-full"></div>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto p-5">
      <h2 class="text-xl font-bold text-gray-800 mb-6 tracking-tight">{{ activeCategory }}</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div 
          v-for="item in filteredMenu" 
          :key="item.id"
          class="flex gap-4 p-4 bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] transition-all hover:shadow-lg"
        >
          <div class="w-24 h-24 flex-shrink-0 relative overflow-hidden rounded-2xl bg-gray-100">
            <img :src="item.image" :alt="item.name" class="w-full h-full object-cover transition-transform duration-500" :class="{ 'grayscale opacity-50': !item.isAvailable }">
          </div>

          <div class="flex-grow flex flex-col">
            <div class="flex justify-between items-start mb-1">
              <h3 class="font-bold text-gray-900 text-sm md:text-base leading-tight" :class="{ 'text-gray-400': !item.isAvailable }">{{ item.name }}</h3>
              <span v-if="!item.isAvailable" class="text-[10px] font-black uppercase tracking-wider text-red-500 bg-red-50 px-2 py-1 rounded-lg">Habis</span>
            </div>
            
            <p class="font-extrabold text-[#FF865E] text-base mb-3" :class="{ 'text-gray-300': !item.isAvailable }">
              Rp {{ formatPrice(item.price) }}
            </p>

            <div class="mt-auto">
              <template v-if="item.isAvailable">
                <button 
                  v-if="getItemQuantity(item.id) === 0" 
                  @click="handleAdd(item)"
                  class="w-full bg-[#FFD93D] hover:bg-[#f7d032] text-[#7A5B0B] text-xs font-bold py-2.5 rounded-xl active:scale-95 transition-all shadow-sm"
                >
                  + Tambah
                </button>
                
                <div v-else class="flex items-center justify-between bg-gray-50 rounded-xl p-1 w-32 border border-gray-100">
                  <button 
                    @click="handleRemove(item.id)"
                    class="w-8 h-8 rounded-lg bg-white text-[#FF865E] flex items-center justify-center font-black shadow-sm active:scale-90 transition-all"
                  >
                    −
                  </button>
                  <span class="font-bold text-sm text-gray-900">{{ getItemQuantity(item.id) }}</span>
                  <button 
                    @click="handleAdd(item)"
                    class="w-8 h-8 rounded-lg bg-[#FF865E] text-white flex items-center justify-center font-black shadow-sm active:scale-90 transition-all"
                  >
                    +
                  </button>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </main>

    <div v-if="showModal" class="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/60 backdrop-blur-md">
      <div class="bg-white rounded-[2.5rem] p-8 w-full max-w-sm shadow-2xl animate-in fade-in zoom-in duration-300">
        <div class="w-16 h-16 bg-[#FF865E]/10 rounded-full flex items-center justify-center mb-6 mx-auto">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-[#FF865E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 class="text-xl font-black text-gray-900 mb-3 text-center">Ganti Pesanan?</h3>
        <p class="text-sm text-gray-500 mb-8 text-center leading-relaxed px-2">
          Pesananmu dari stall sebelumnya akan dihapus otomatis karena kamu hanya bisa memesan dari satu stall saja.
        </p>
        <div class="flex flex-col gap-3">
          <button @click="confirmChangeStall" class="w-full py-4 rounded-2xl font-bold text-white bg-[#FF865E] shadow-lg shadow-[#FF865E]/30 active:scale-95 transition-all">
            Ya, Ganti Pesanan
          </button>
          <button @click="closeModal" class="w-full py-4 rounded-2xl font-bold text-gray-400 bg-gray-50 hover:bg-gray-100 active:scale-95 transition-all">
            Batalkan
          </button>
        </div>
      </div>
    </div>

    <transition name="slide-up">
    <div v-if="!cart.isCartEmpty" class="fixed bottom-0 left-0 right-0 z-50 p-6 pointer-events-none">
        <div class="max-w-7xl mx-auto flex justify-center"> <NuxtLink 
            to="/checkout" 
            class="pointer-events-auto flex items-center justify-between w-full max-w-lg bg-[#FF865E] shadow-[0_20px_50px_rgba(255,134,94,0.4)] text-white rounded-3xl p-5 hover:brightness-110 active:scale-[0.98] transition-all"
        >
            <div class="flex flex-col border-r border-white/20 pr-6">
            <span class="text-[10px] text-white/70 font-black uppercase tracking-[0.1em]">{{ cart.totalItems }} Item</span>
            <span class="text-xl font-black">Rp {{ formatPrice(cart.totalPrice) }}</span>
            </div>

            <div class="flex items-center gap-3 font-black text-lg tracking-wide bg-white/20 px-6 py-3 rounded-2xl backdrop-blur-md">
            Checkout
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            </div>
        </NuxtLink>
        </div>
    </div>
    </transition>

  </div>
</template>

<style scoped>
.hide-scrollbar::-webkit-scrollbar { display: none; }
.hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from, .slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>