import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// Definisi tipe data biar TypeScript pinter
interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
  category: string
}

export const useCartStore = defineStore('cart', () => {
  // --- STATE ---
  const items = ref<CartItem[]>([])
  const currentStallId = ref<number | null>(null)
  const tableNumber = ref('')

  // --- GETTERS ---
  const totalItems = computed(() => 
    items.value.reduce((total, item) => total + item.quantity, 0)
  )
  
  const totalPrice = computed(() => 
    items.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  )
  
  const isCartEmpty = computed(() => items.value.length === 0)

  // --- ACTIONS ---
  function addToCart(item: any, stallId: number) {
    // Pastikan stallId diubah ke number biar perbandingannya akurat
    const targetStallId = Number(stallId)

    // Logika Single-Stall: Cek apakah user mau nambah dari stall yang beda
    if (currentStallId.value !== null && currentStallId.value !== targetStallId) {
      return false // Kembalikan false supaya UI munculin modal warning
    }
    
    currentStallId.value = targetStallId
    
    const existingItem = items.value.find(i => i.id === item.id)
    
    if (existingItem) {
      existingItem.quantity++
    } else {
      // Masukin item baru dengan quantity awal 1
      items.value.push({ ...item, quantity: 1 })
    }
    
    return true // Berhasil nambah
  }

  function removeFromCart(itemId: number) {
    const existingItem = items.value.find(i => i.id === itemId)
    
    if (existingItem) {
      if (existingItem.quantity > 1) {
        existingItem.quantity--
      } else {
        // Kalau sisa 1, hapus dari array
        items.value = items.value.filter(i => i.id !== itemId)
      }
    }
    
    // Reset Stall ID kalau keranjang bener-bener kosong
    if (items.value.length === 0) {
      currentStallId.value = null
    }
  }

  function clearCart() {
    items.value = []
    currentStallId.value = null
  }

  function setTableNumber(val: string) {
    tableNumber.value = val
  }

  return {
    items,
    currentStallId,
    tableNumber,
    totalItems,
    totalPrice,
    isCartEmpty,
    addToCart,
    removeFromCart,
    clearCart,
    setTableNumber
  }
})