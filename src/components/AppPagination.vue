<template>
  <nav
    v-if="totalPages > 1"
    class="flex items-center justify-center gap-1 mt-12 select-none"
    aria-label="Pagination"
  >
    <button
      @click="emit('change', currentPage - 1)"
      :disabled="currentPage === 1"
      class="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 active:scale-95"
    >
      <IconChevronLeft :size="14" :stroke-width="2.5" />
      Prev
    </button>

    <div class="flex items-center gap-1">
      <template v-for="page in visiblePages" :key="`pg-${page}`">
        <span v-if="page === '...'" class="w-8 text-center text-zinc-600 text-sm">···</span>
        <button
          v-else
          @click="emit('change', page)"
          class="w-9 h-9 flex items-center justify-center rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95"
          :class="page === currentPage
            ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/50 scale-105'
            : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'"
        >
          {{ page }}
        </button>
      </template>
    </div>

    <button
      @click="emit('change', currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200 active:scale-95"
    >
      Next
      <IconChevronRight :size="14" :stroke-width="2.5" />
    </button>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { IconChevronLeft, IconChevronRight } from './icons/index.js'

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages:  { type: Number, required: true },
})

const emit = defineEmits(['change'])

const visiblePages = computed(() => {
  const { currentPage: cp, totalPages: tp } = props
  if (tp <= 7) return Array.from({ length: tp }, (_, i) => i + 1)
  if (cp <= 4)      return [1, 2, 3, 4, 5, '...', tp]
  if (cp >= tp - 3) return [1, '...', tp - 4, tp - 3, tp - 2, tp - 1, tp]
  return [1, '...', cp - 1, cp, cp + 1, '...', tp]
})
</script>