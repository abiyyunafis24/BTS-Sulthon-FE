<template>
  <Teleport to="body">
    <div class="fixed top-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none w-80">
      <TransitionGroup name="toast">
        <div
          v-for="t in toasts"
          :key="t.id"
          class="pointer-events-auto relative flex items-start gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium shadow-2xl border backdrop-blur-md overflow-hidden"
          :class="toastStyles(t.type)"
        >
          <div class="flex-shrink-0 mt-0.5">
            <component :is="toastIcon(t.type)" :size="16" :stroke-width="2.5" />
          </div>
          <span class="flex-1 leading-relaxed text-xs">{{ t.message }}</span>
          <button
            @click="dismiss(t.id)"
            class="flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-white/10"
          >
            <IconX :size="14" />
          </button>
          <div
            class="absolute bottom-0 left-0 h-[2px] bg-current opacity-30 animate-[progress_linear]"
            :style="{ width: '100%', animationDuration: t.duration + 'ms', animationFillMode: 'forwards' }"
          />
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { useToast } from '../composables/useToast'
import { IconCheck, IconAlertCircle, IconInfo, IconX } from './icons/index.js'

const { toasts, dismiss } = useToast()

const toastStyles = (type) => ({
  success: 'bg-emerald-950/95 border-emerald-800/60 text-emerald-200 shadow-emerald-900/30',
  error:   'bg-red-950/95 border-red-800/60 text-red-200 shadow-red-900/30',
  info:    'bg-violet-950/95 border-violet-800/60 text-violet-200 shadow-violet-900/30',
}[type] ?? 'bg-zinc-900/95 border-zinc-700 text-zinc-100')

const toastIcon = (type) => ({
  success: IconCheck,
  error:   IconAlertCircle,
  info:    IconInfo,
}[type] ?? IconInfo)
</script>

<style scoped>
@keyframes progress {
  from { width: 100%; }
  to { width: 0%; }
}
</style>