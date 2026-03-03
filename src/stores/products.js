import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getProductsApi, getCategoriesApi, createProductApi } from '@/api/products'

const PAGE_SIZE = 12

export const useProductStore = defineStore('products', () => {
  const allProducts = ref([])
  const categories = ref([])
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(1)
  const searchQuery = ref('')
  const totalFetched = ref(0)
  const hasMore = ref(true)

  const filteredProducts = computed(() => {
    const q = searchQuery.value.toLowerCase().trim()
    if (!q) return allProducts.value
    return allProducts.value.filter((p) =>
      p.title.toLowerCase().includes(q)
    )
  })

  const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * PAGE_SIZE
    return filteredProducts.value.slice(start, start + PAGE_SIZE)
  })

  const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredProducts.value.length / PAGE_SIZE))
  )

  async function fetchProducts(loadMore = false) {
    if (loading.value) return
    loading.value = true
    error.value = null
    try {
      const offset = loadMore ? allProducts.value.length : 0
      const { data } = await getProductsApi(offset, 60)
      if (!loadMore) allProducts.value = []
      const sanitized = (data || []).map(sanitizeProduct)
      allProducts.value.push(...sanitized)
      totalFetched.value = allProducts.value.length
      hasMore.value = data.length === 60
    } catch (err) {
      error.value = err.response?.data?.message || 'Gagal memuat produk.'
    } finally {
      loading.value = false
    }
  }

  async function fetchCategories() {
    try {
      const { data } = await getCategoriesApi()
      categories.value = data || []
    } catch {}
  }

  async function addProduct(payload) {
    const { data } = await createProductApi(payload)
    allProducts.value.unshift(sanitizeProduct(data))
    return data
  }

  function setSearch(q) {
    searchQuery.value = q
    currentPage.value = 1
  }

  function setPage(p) {
    if (p >= 1 && p <= totalPages.value) currentPage.value = p
  }

  function sanitizeProduct(p) {
    return {
      ...p,
      images: Array.isArray(p.images)
        ? p.images.map((img) => {
            if (typeof img !== 'string') return null
            const cleaned = img.replace(/[\[\]"]/g, '').trim()
            return cleaned.startsWith('http') ? cleaned : null
          }).filter(Boolean)
        : [],
    }
  }

  return {
    allProducts, categories, loading, error, currentPage,
    searchQuery, hasMore, filteredProducts, paginatedProducts,
    totalPages, fetchProducts, fetchCategories, addProduct,
    setSearch, setPage,
  }
})