<template>
  <div class="min-h-screen bg-zinc-950">
    <header class="sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-xl border-b border-zinc-900">
      <div class="max-w-screen-md mx-auto px-5 sm:px-8 h-16 flex items-center gap-3">
        <RouterLink
          to="/products"
          class="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition-colors duration-200 group"
        >
          <span class="w-8 h-8 rounded-lg bg-zinc-900 group-hover:bg-zinc-800 border border-zinc-800 flex items-center justify-center transition-all duration-200">
            <IconChevronLeft :size="16" :stroke-width="2.5" />
          </span>
          <span class="text-sm font-medium hidden sm:block">Back to Catalog</span>
        </RouterLink>

        <div class="w-px h-5 bg-zinc-800" />

        <div class="flex items-center gap-2.5">
          <div class="w-7 h-7 rounded-lg bg-violet-600/15 border border-violet-500/20 flex items-center justify-center">
            <IconPlus :size="14" class="text-violet-400" :stroke-width="2.5" />
          </div>
          <span class="text-sm font-semibold text-zinc-200">Add New Product</span>
        </div>
      </div>
    </header>

    <main class="max-w-screen-md mx-auto px-5 sm:px-8 py-10">
      <Transition name="slideup" appear>
        <div>
          <div class="mb-8">
            <h1 class="font-display text-3xl text-zinc-100 mb-1.5">New Product</h1>
            <p class="text-zinc-500 text-sm">Fill in the details to add a product to your catalog.</p>
          </div>

          <div class="bg-zinc-900/60 border border-zinc-800 rounded-3xl overflow-hidden">
            <div class="px-6 sm:px-8 py-6 border-b border-zinc-800 flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <IconPackage :size="16" class="text-zinc-500" />
                <span class="text-sm font-semibold text-zinc-300">Product Details</span>
              </div>
              <span class="text-xs text-zinc-600">Fields marked <span class="text-violet-400">*</span> are required</span>
            </div>

            <form @submit.prevent="handleSubmit" novalidate class="px-6 sm:px-8 py-8 space-y-6">
              <div class="grid sm:grid-cols-2 gap-6">
                <div class="sm:col-span-2">
                  <AppInput
                    input-id="title"
                    v-model="form.title"
                    label="Product Name"
                    placeholder="e.g. Running Shoes Nike Air Max"
                    :error="errors.title"
                    required
                    maxlength="150"
                  />
                  <div class="flex justify-end mt-1">
                    <span class="text-[10px]" :class="form.title.length > 130 ? 'text-amber-500' : 'text-zinc-600'">
                      {{ form.title.length }}/150
                    </span>
                  </div>
                </div>

                <AppInput
                  input-id="price"
                  v-model="form.price"
                  label="Price (USD)"
                  type="number"
                  placeholder="0.00"
                  :error="errors.price"
                  required
                  min="0"
                  step="0.01"
                />

                <div class="space-y-1.5">
                  <label class="block text-xs font-semibold uppercase tracking-widest text-zinc-400">
                    Category <span class="text-violet-400 normal-case tracking-normal">*</span>
                  </label>
                  <div class="relative">
                    <select
                      v-model="form.categoryId"
                      class="w-full bg-zinc-900 border text-sm text-zinc-100 rounded-xl px-4 py-3 outline-none appearance-none transition-all duration-200 cursor-pointer"
                      :class="errors.categoryId
                        ? 'border-red-500/60 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'border-zinc-800 hover:border-zinc-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20'"
                    >
                      <option value="" disabled class="bg-zinc-900 text-zinc-500">
                        {{ productStore.categories.length ? 'Select a category' : 'Loading categories…' }}
                      </option>
                      <option
                        v-for="cat in productStore.categories"
                        :key="cat.id"
                        :value="cat.id"
                        class="bg-zinc-900"
                      >
                        {{ cat.name }}
                      </option>
                    </select>
                    <IconChevronRight
                      :size="14"
                      class="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none rotate-90"
                    />
                  </div>
                  <Transition name="ferr">
                    <p v-if="errors.categoryId" class="flex items-center gap-1.5 text-xs text-red-400 font-medium">
                      <IconAlertCircle :size="12" :stroke-width="2.5" />
                      {{ errors.categoryId }}
                    </p>
                  </Transition>
                </div>

                <div class="sm:col-span-2">
                  <AppInput
                    input-id="description"
                    v-model="form.description"
                    label="Description"
                    type="textarea"
                    placeholder="Describe the product (optional)…"
                    :rows="4"
                  />
                </div>

                <div class="sm:col-span-2 space-y-1.5">
                  <AppInput
                    input-id="images"
                    v-model="form.imagesRaw"
                    label="Image URL"
                    placeholder="https://example.com/product.jpg"
                    :error="errors.imagesRaw"
                  />
                  <Transition name="ferr">
                    <div
                      v-if="form.imagesRaw && !errors.imagesRaw"
                      class="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-xl border border-zinc-700/50"
                    >
                      <img
                        :src="form.imagesRaw"
                        alt="Preview"
                        class="w-12 h-12 object-cover rounded-lg border border-zinc-700"
                        @error="imgPreviewError = true"
                        @load="imgPreviewError = false"
                      />
                      <div v-if="!imgPreviewError">
                        <p class="text-xs font-medium text-zinc-300">Image Preview</p>
                        <p class="text-[10px] text-zinc-500 truncate max-w-[200px]">{{ form.imagesRaw }}</p>
                      </div>
                      <div v-else class="text-xs text-zinc-500 flex items-center gap-1.5">
                        <IconAlertCircle :size="12" class="text-amber-500" />
                        Unable to load preview
                      </div>
                    </div>
                  </Transition>
                </div>
              </div>

              <div class="flex items-center gap-3 pt-2 border-t border-zinc-800">
                <button
                  type="submit"
                  :disabled="submitting"
                  class="flex items-center justify-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 active:bg-violet-700 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl transition-all duration-200 active:scale-[0.98] shadow-lg shadow-violet-900/30"
                >
                  <IconLoader v-if="submitting" :size="16" />
                  <IconCheck v-else :size="16" :stroke-width="2.5" />
                  {{ submitting ? 'Saving…' : 'Save Product' }}
                </button>
                <RouterLink
                  to="/products"
                  class="px-5 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-zinc-100 text-sm font-semibold rounded-xl transition-all duration-200 active:scale-[0.98]"
                >
                  Cancel
                </RouterLink>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useToast } from '../composables/useToast'
import AppInput from '../components/AppInput.vue'
import {
  IconChevronLeft, IconChevronRight, IconPlus, IconPackage,
  IconAlertCircle, IconLoader, IconCheck,
} from '../components/icons/index.js'

const router = useRouter()
const productStore = useProductStore()
const { show } = useToast()

const submitting = ref(false)
const imgPreviewError = ref(false)

const form = reactive({ title: '', price: '', description: '', categoryId: '', imagesRaw: '' })
const errors = reactive({ title: '', price: '', categoryId: '', imagesRaw: '' })

const validate = () => {
  errors.title = !form.title.trim() ? 'Product name is required'
    : form.title.length > 150 ? 'Maximum 150 characters' : ''
  errors.price = form.price === '' ? 'Price is required'
    : isNaN(Number(form.price)) || Number(form.price) < 0 ? 'Must be a positive number' : ''
  errors.categoryId  = !form.categoryId ? 'Category is required' : ''
  errors.imagesRaw = form.imagesRaw && !/^https?:\/\/.+\..+/.test(form.imagesRaw.trim())
    ? 'Enter a valid URL (https://…)' : ''
  return !errors.title && !errors.price && !errors.categoryId && !errors.imagesRaw
}

const handleSubmit = async () => {
  if (!validate() || submitting.value) return
  submitting.value = true
  try {
    const payload = {
      title:       form.title.trim(),
      price:       Number(form.price),
      description: form.description.trim() || 'No description provided.',
      categoryId:  Number(form.categoryId),
      images:      form.imagesRaw.trim() ? [form.imagesRaw.trim()] : ['https://placehold.co/600x800/18181b/7c3aed?text=No+Image'],
    }
    await productStore.addProduct(payload)
    show('Product added successfully!', 'success')
    router.push('/products')
  } catch (err) {
    const msg = err.response?.data?.message ?? 'Failed to save product.'
    show(Array.isArray(msg) ? msg.join(' · ') : msg, 'error')
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  if (productStore.categories.length === 0) productStore.fetchCategories()
})
</script>