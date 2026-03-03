import { ref } from 'vue'

const toasts = ref([])
let counter = 0

export function useToast() {
  function show(message, type = 'success', duration = 4000) {
    const id = ++counter
    toasts.value.push({ id, message, type, duration })
    setTimeout(() => dismiss(id), duration)
  }

  function dismiss(id) {
    const idx = toasts.value.findIndex((t) => t.id === id)
    if (idx !== -1) toasts.value.splice(idx, 1)
  }

  return { toasts, show, dismiss }
}