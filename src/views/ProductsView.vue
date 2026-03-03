<template>
  <div class="min-h-screen bg-zinc-950 flex flex-col">
    <header class="sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-xl border-b border-zinc-900">
      <div class="max-w-screen-xl mx-auto px-5 sm:px-8 h-16 flex items-center gap-4">
        <RouterLink to="/products" class="flex items-center gap-2.5 flex-shrink-0">
          <div class="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/25 flex items-center justify-center">
            <IconShoppingBag :size="16" class="text-violet-400" />
          </div>
          <span class="font-display text-lg text-zinc-100 hidden sm:block tracking-tight">BTS Store</span>
        </RouterLink>

        <div class="flex-1 max-w-sm mx-auto">
          <div class="relative">
            <IconSearch :size="14" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
            <input
              v-model="searchInput"
              type="search"
              placeholder="Search products…"
              class="w-full bg-zinc-900 border border-zinc-800 hover:border-zinc-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 rounded-xl pl-9 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all duration-200"
            />
            <Transition name="ferr">
              <button
                v-if="searchInput"
                @click="clearSearch"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors p-0.5"
              >
                <IconX :size="14" />
              </button>
            </Transition>
          </div>
        </div>

        <div class="flex items-center gap-2 flex-shrink-0">
          <RouterLink
            to="/products/add"
            class="inline-flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 active:bg-violet-700 active:scale-95 text-white text-xs font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-900/30"
          >
            <IconPlus :size="14" :stroke-width="2.5" />
            <span class="hidden sm:inline">Add Product</span>
          </RouterLink>

          <div class="w-px h-6 bg-zinc-800 mx-1 hidden sm:block" />

          <div class="hidden sm:flex items-center gap-2">
            <div class="w-7 h-7 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
              <span class="text-[10px] font-bold text-violet-400">{{ userInitial }}</span>
            </div>
          </div>

          <button
            @click="handleLogout"
            title="Sign out"
            class="flex items-center gap-1.5 px-3 py-2.5 text-zinc-500 hover:text-red-400 hover:bg-red-950/30 text-xs font-semibold rounded-xl transition-all duration-200 active:scale-95"
          >
            <IconLogOut :size="14" />
            <span class="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>

    <div class="border-b border-zinc-900 bg-zinc-950/60">
      <div class="max-w-screen-xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-end gap-3 justify-between">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl text-zinc-100">Product Catalog</h1>
          <p class="text-zinc-500 text-sm mt-1">
            <Transition name="ferr" mode="out-in">
              <span :key="productStore.filteredProducts.length">
                <span class="text-zinc-300 font-semibold">{{ productStore.filteredProducts.length }}</span> products
                <template v-if="productStore.searchQuery"> matching "<span class="text-violet-400">{{ productStore.searchQuery }}</span>"</template>
              </span>
            </Transition>
          </p>
        </div>

        <div class="flex items-center gap-2 text-xs text-zinc-500">
          <span>Page {{ productStore.currentPage }} of {{ productStore.totalPages }}</span>
        </div>
      </div>
    </div>

    <main class="flex-1 max-w-screen-xl mx-auto px-5 sm:px-8 py-8 w-full">
      <div
        v-if="productStore.loading && productStore.allProducts.length === 0"
        class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
      >
        <ProductCardSkeleton v-for="n in 15" :key="`sk-${n}`" />
      </div>

      <div
        v-else-if="productStore.error"
        class="flex flex-col items-center justify-center py-32 gap-5 text-center"
      >
        <div class="w-16 h-16 rounded-2xl bg-red-950/40 border border-red-900/40 flex items-center justify-center">
          <IconAlertCircle :size="28" class="text-red-400" :stroke-width="1.5" />
        </div>
        <div>
          <p class="text-zinc-200 font-semibold mb-1">Failed to load products</p>
          <p class="text-zinc-500 text-sm">{{ productStore.error }}</p>
        </div>
        <button
          @click="productStore.fetchProducts()"
          class="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-semibold rounded-xl transition-all duration-200 active:scale-95"
        >
          <IconRefreshCw :size="14" />
          Try Again
        </button>
      </div>

      <div
        v-else-if="!productStore.loading && productStore.paginatedProducts.length === 0"
        class="flex flex-col items-center justify-center py-32 gap-4 text-center"
      >
        <div class="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
          <IconSearch :size="24" class="text-zinc-600" :stroke-width="1.5" />
        </div>
        <div>
          <p class="text-zinc-300 font-semibold mb-1">No results found</p>
          <p class="text-zinc-500 text-sm">No products match "<span class="text-zinc-400">{{ productStore.searchQuery }}</span>"</p>
        </div>
        <button
          @click="clearSearch"
          class="text-violet-400 hover:text-violet-300 text-sm font-medium transition-colors"
        >
          Clear search
        </button>
      </div>

      <template v-else>
        <TransitionGroup
          name="card"
          tag="div"
          class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
        >
          <ProductCard
            v-for="(product, idx) in productStore.paginatedProducts"
            :key="product.id"
            :product="product"
            :index="idx"
          />
        </TransitionGroup>

        <AppPagination
          :current-page="productStore.currentPage"
          :total-pages="productStore.totalPages"
          @change="onPageChange"
        />
      </template>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useAuthStore } from '../stores/auth'
import { useDebounce } from '../composables/useDebounce'
import ProductCard from '../components/ProductCard.vue'
import ProductCardSkeleton from '../components/ProductCardSkeleton.vue'
import AppPagination from '../components/AppPagination.vue'
import {
  IconSearch, IconPlus, IconLogOut, IconShoppingBag,
  IconAlertCircle, IconRefreshCw, IconX,
} from '../components/icons/index.js'

const router = useRouter()
const productStore = useProductStore()
const authStore = useAuthStore()

const searchInput = ref(productStore.searchQuery)
const debouncedSearch = useDebounce(searchInput, 400)

const userInitial = computed(() => {
  const name = authStore.user?.name || authStore.user?.email || 'U'
  return name.charAt(0).toUpperCase()
})

watch(debouncedSearch, (val) => productStore.setSearch(val))

const clearSearch = () => {
  searchInput.value = ''
  productStore.setSearch('')
}

const onPageChange = (page) => {
  productStore.setPage(page)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

onMounted(() => {
  if (productStore.allProducts.length === 0) productStore.fetchProducts()
})
</script>