<template>
  <div class="space-y-1.5">
    <label
      v-if="label"
      :for="inputId"
      class="block text-xs font-semibold uppercase tracking-widest text-zinc-400"
    >
      {{ label }}
      <span v-if="required" class="text-violet-400 ml-0.5 normal-case tracking-normal">*</span>
    </label>

    <div class="relative group">
      <component
        :is="type === 'textarea' ? 'textarea' : 'input'"
        :id="inputId"
        v-bind="$attrs"
        :type="inputType"
        :value="modelValue"
        :rows="type === 'textarea' ? rows : undefined"
        @input="$emit('update:modelValue', $event.target.value)"
        @focus="focused = true"
        @blur="focused = false"
        class="peer w-full bg-zinc-900 border text-sm text-zinc-100 placeholder-zinc-600 rounded-xl px-4 outline-none transition-all duration-200"
        :class="[
          type === 'textarea' ? 'py-3 resize-none min-h-[100px]' : 'py-3',
          hasPasswordToggle ? 'pr-11' : '',
          error
            ? 'border-red-500/60 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
            : 'border-zinc-800 hover:border-zinc-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20',
        ]"
      />

      <button
        v-if="hasPasswordToggle"
        type="button"
        tabindex="-1"
        @click="showPassword = !showPassword"
        class="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors duration-150 p-1 rounded"
      >
        <component :is="showPassword ? IconEyeOff : IconEye" :size="16" />
      </button>
    </div>

    <Transition name="ferr">
      <p v-if="error" class="flex items-center gap-1.5 text-xs text-red-400 font-medium">
        <IconAlertCircle :size="12" :stroke-width="2.5" />
        {{ error }}
      </p>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { IconEye, IconEyeOff, IconAlertCircle } from './icons/index.js'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  inputId: { type: String, default: () => `input-${Math.random().toString(36).slice(2, 7)}` },
  label: String,
  type: { type: String, default: 'text' },
  modelValue: { type: [String, Number], default: '' },
  error: String,
  required: Boolean,
  rows: { type: Number, default: 4 },
})

defineEmits(['update:modelValue'])

const focused = ref(false)
const showPassword = ref(false)

const hasPasswordToggle = computed(() => props.type === 'password')
const inputType = computed(() => {
  if (props.type !== 'password') return props.type
  return showPassword.value ? 'text' : 'password'
})
</script>