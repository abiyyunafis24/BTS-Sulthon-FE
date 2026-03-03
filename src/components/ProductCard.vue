<template>
  <article
    class="group relative bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ease-spring hover:border-zinc-700 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40"
    :style="{ animationDelay: `${index * 60}ms` }"
  >
    <div class="relative overflow-hidden bg-zinc-800 aspect-[4/5]">
      <Transition name="img-fade">
        <img
          v-if="imgSrc && !imgError"
          :src="imgSrc"
          :alt="product.title"
          loading="lazy"
          class="w-full h-full object-cover transition-transform duration-500 ease-spring group-hover:scale-105"
          @error="imgError = true"
        />
        <div
          v-else
          class="absolute inset-0 flex flex-col items-center justify-center gap-2 text-zinc-700"
        >
          <IconImage :size="32" :stroke-width="1.5" />
          <span class="text-xs font-medium">No Image</span>
        </div>
      </Transition>

      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div class="absolute top-3 left-3">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/60 backdrop-blur-sm border border-white/10 text-zinc-300">
          <IconTag :size="10" :stroke-width="2.5" />
          {{ product.category?.name ?? 'Uncategorized' }}
        </span>
      </div>
    </div>

    <div class="p-4 space-y-1.5">
      <h3 class="text-sm font-semibold text-zinc-100 leading-snug line-clamp-2 group-hover:text-white transition-colors duration-200 min-h-[2.5rem]">
        {{ product.title }}
      </h3>
      <div class="flex items-center justify-between pt-1">
        <span class="text-base font-bold text-violet-400 tracking-tight">
          {{ formatPrice(product.price) }}
        </span>
        <span class="text-[10px] text-zinc-600 font-medium uppercase tracking-wider">USD</span>
      </div>
    </div>
  </article>
</template>

<script setup>
import { ref, computed } from 'vue'
import { IconImage, IconTag } from './icons/index.js'

const props = defineProps({
  product: { type: Object, required: true },
  index:   { type: Number, default: 0 },
})

const imgError = ref(false)
const imgSrc = computed(() => props.product.images?.[0] ?? null)

const formatPrice = (price) => {
  const n = Number(price)
  return isNaN(n) ? '$0.00' : `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
</script>

<style scoped>
.img-fade-enter-active { transition: opacity 0.3s ease; }
.img-fade-enter-from { opacity: 0; }
</style>