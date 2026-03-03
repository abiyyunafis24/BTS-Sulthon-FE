<template>
  <div class="min-h-screen bg-zinc-950 flex items-center justify-center p-4 relative overflow-hidden">
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/6 rounded-full blur-[120px]" />
      <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-900/8 rounded-full blur-[100px]" />
      <div
        class="absolute inset-0 opacity-[0.015]"
        :style="bgPattern"
        />
    </div>

    <Transition name="slideup" appear>
      <div class="relative w-full max-w-[420px]">
        <div class="mb-8 text-center">
          <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-violet-600/15 border border-violet-500/20 mb-5">
            <IconShoppingBag :size="24" class="text-violet-400" />
          </div>
          <h1 class="font-display text-3xl text-zinc-100 mb-2">Welcome back</h1>
          <p class="text-zinc-500 text-sm">Sign in to your store account</p>
        </div>

        <div class="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl shadow-black/50">
          <form @submit.prevent="handleLogin" novalidate class="space-y-5">
            <AppInput
              input-id="email"
              v-model="form.email"
              label="Email Address"
              type="email"
              placeholder="john@mail.com"
              :error="errors.email"
              required
              autocomplete="email"
            />
            <AppInput
              input-id="password"
              v-model="form.password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              :error="errors.password"
              required
              autocomplete="current-password"
            />

            <Transition name="ferr">
              <div
                v-if="authStore.error"
                class="flex items-start gap-3 text-xs text-red-300 bg-red-950/50 border border-red-900/50 rounded-xl px-4 py-3"
              >
                <IconAlertCircle :size="14" class="flex-shrink-0 mt-0.5" :stroke-width="2.5" />
                <span>{{ authStore.error }}</span>
              </div>
            </Transition>

            <button
              type="submit"
              :disabled="authStore.loading"
              class="relative w-full py-3.5 bg-violet-600 hover:bg-violet-500 active:bg-violet-700 disabled:bg-violet-900 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl transition-all duration-200 active:scale-[0.98] shadow-lg shadow-violet-900/40 overflow-hidden group"
            >
              <span class="flex items-center justify-center gap-2">
                <IconLoader v-if="authStore.loading" :size="16" />
                <span>{{ authStore.loading ? 'Signing in…' : 'Sign In' }}</span>
              </span>
              <div class="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-200" />
            </button>
          </form>

          <div class="mt-6 pt-5 border-t border-zinc-800">
            <p class="text-xs text-zinc-600 text-center mb-2.5 uppercase tracking-wider font-semibold">Demo credentials</p>
            <div class="grid grid-cols-2 gap-2">
              <button
                @click="fillDemo"
                type="button"
                class="text-xs text-zinc-500 hover:text-zinc-300 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/50 rounded-lg px-3 py-2 transition-all duration-200 text-left"
              >
                <span class="block text-zinc-400 font-medium">john@mail.com</span>
                <span class="text-zinc-600">changeme</span>
              </button>
              <button
                @click="fillDemo2"
                type="button"
                class="text-xs text-zinc-500 hover:text-zinc-300 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/50 rounded-lg px-3 py-2 transition-all duration-200 text-left"
              >
                <span class="block text-zinc-400 font-medium">maria@mail.com</span>
                <span class="text-zinc-600">12345</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppInput from '@/components/AppInput.vue'
import { IconShoppingBag, IconAlertCircle, IconLoader } from '@/components/icons/index.js'

const router  = useRouter()
const route   = useRoute()
const authStore = useAuthStore()

const form   = reactive({ email: '', password: '' })
const errors = reactive({ email: '', password: '' })

const validate = () => {
  errors.email = !form.email.trim()
    ? 'Email is required'
    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? 'Invalid email format' : ''
  errors.password = !form.password.trim() ? 'Password is required' : ''
  return !errors.email && !errors.password
}

const handleLogin = async () => {
  if (!validate()) return
  const ok = await authStore.login(form.email, form.password)
  if (ok) router.push(route.query.redirect || '/products')
}

const fillDemo  = () => { form.email = 'john@mail.com';  form.password = 'changeme' }
const fillDemo2 = () => { form.email = 'maria@mail.com'; form.password = '12345' }

const bgPattern = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
}
</script>