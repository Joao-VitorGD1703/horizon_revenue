<template>
  <header class="sticky top-0 z-30 bg-ivory/85 backdrop-blur border-b border-line">
    <div class="max-w-content mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
      <!-- Logo -->
      <router-link to="/" class="flex items-center gap-2.5 rounded-lg shrink-0" aria-label="Horizon Revenue">
        <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
          <rect width="28" height="28" rx="8" fill="#0B1F3A" />
          <path d="M6 18h16" stroke="#C8A15A" stroke-width="1.6" stroke-linecap="round" />
          <path d="M9 18a5 5 0 0 1 10 0" fill="none" stroke="#fff" stroke-width="1.6" />
        </svg>
        <span class="text-[19px] font-semibold text-ink tracking-[-0.01em]">Horizon <span class="font-medium text-gold-700">Revenue</span></span>
      </router-link>

      <!-- Navegação (desktop) -->
      <nav v-if="showNav" class="hidden md:flex items-center gap-1" aria-label="Navegação principal">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="px-3.5 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="route.path === item.to ? 'bg-white ring-1 ring-line text-ink' : 'text-ink-2 hover:text-ink'"
          :aria-current="route.path === item.to ? 'page' : undefined"
        >{{ item.label }}</router-link>
      </nav>

      <!-- Ações à direita -->
      <div class="flex items-center gap-3">
        <span v-if="isLoggedIn && route.path !== '/' && !isTrialUser" class="pill-ai hidden sm:inline-flex">✦ IA ativa</span>

        <span v-if="route.path === '/dashboard' && hotelName" class="hidden lg:block text-sm text-ink-2 max-w-[180px] truncate" :title="hotelName">{{ hotelName }}</span>

        <div
          v-if="isLoggedIn && route.path !== '/' && initials"
          class="w-[34px] h-[34px] rounded-full bg-navy-800 text-gold-500 grid place-items-center text-[13px] font-semibold shrink-0"
          :title="userName"
          :aria-label="userName"
        >{{ initials }}</div>

        <!-- Sair da Conta (Logout) -->
        <button
          v-if="route.path !== '/'"
          @click="logout"
          class="w-9 h-9 grid place-items-center rounded-btn text-ink-2 hover:text-ink hover:bg-sand transition-colors"
          title="Sair da conta"
          aria-label="Sair da conta"
        >
          <LogOutIcon class="w-[18px] h-[18px]" />
        </button>

        <!-- Menu mobile -->
        <button
          v-if="showNav"
          @click="mobileOpen = !mobileOpen"
          class="md:hidden w-9 h-9 grid place-items-center rounded-btn text-ink hover:bg-sand transition-colors"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav"
          aria-label="Abrir menu"
        >
          <XIcon v-if="mobileOpen" class="w-5 h-5" />
          <MenuIcon v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Navegação (mobile) -->
    <nav v-if="showNav && mobileOpen" id="mobile-nav" class="md:hidden border-t border-line px-5 py-3 flex flex-col gap-1" aria-label="Navegação principal">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        @click="mobileOpen = false"
        class="px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors"
        :class="route.path === item.to ? 'bg-white ring-1 ring-line text-ink' : 'text-ink-2 hover:text-ink'"
        :aria-current="route.path === item.to ? 'page' : undefined"
      >{{ item.label }}</router-link>
    </nav>
  </header>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { LogOut as LogOutIcon, Menu as MenuIcon, X as XIcon } from 'lucide-vue-next'
import { useRouter, useRoute } from 'vue-router'
import { supabase } from '@/lib/supabaseClient'
import { hasActiveSubscription } from '@/lib/subscriptionUtils'

const router = useRouter()
const route = useRoute()

const userName = ref('')
const hotelName = ref('')
const isLoggedIn = ref(false)
const isTrialUser = ref(false)

// --- Estado apenas visual ---
const mobileOpen = ref(false)

const navItems = [
  { to: '/dashboard', label: 'Painel' },
  { to: '/docs', label: 'Documentação' },
  { to: '/settings', label: 'Configurações' }
]

const showNav = computed(() => isLoggedIn.value && route.path !== '/')

const initials = computed(() => {
  const parts = (userName.value || '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  const first = parts[0][0] || ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
})

const fetchUser = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  
  if (session?.user?.id) {
    isLoggedIn.value = true
    const { data: userData, error } = await supabase
      .from('users')
      .select('name, hotel_name, subscription_status, cancel_at_period_end, premium_until, is_active')
      .eq('id', session.user.id)
      .single()

    if (!error && userData) {
      userName.value = userData.name || ''
      hotelName.value = userData.hotel_name || ''
      
      isTrialUser.value = !hasActiveSubscription(userData)
    }
  } else {
    isLoggedIn.value = false
    isTrialUser.value = false
    userName.value = ''
    hotelName.value = ''
  }
}

onMounted(() => {
  fetchUser()

  supabase.auth.onAuthStateChange((_, session) => {
    if (session?.user) {
      fetchUser()
    } else {
      isLoggedIn.value = false
      isTrialUser.value = false
      userName.value = ''
      hotelName.value = ''
    }
  })
})

const logout = async () => {
  await supabase.auth.signOut()
  isLoggedIn.value = false
  isTrialUser.value = false
  userName.value = ''
  hotelName.value = ''
  router.push('/login')
}
</script>
