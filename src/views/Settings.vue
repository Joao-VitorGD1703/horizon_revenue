<template>
  <div class="flex-1 w-full px-5 md:px-8 py-8 md:py-10">
    <div class="max-w-2xl mx-auto">
      <p class="eyebrow">Conta</p>
      <h1 class="mt-2 mb-6 text-[28px] md:text-[32px] font-semibold tracking-[-0.015em] text-ink">Configurações da Conta</h1>

      <div class="card p-6 md:p-8">
        <!-- Div de Status -->
        <div v-if="successMessage" role="status" class="mb-6 bg-status-fair-bg text-status-fair rounded-btn px-4 py-3 text-sm flex items-center gap-2">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          {{ successMessage }}
        </div>
        <div v-if="errorMessage" role="alert" class="mb-6 bg-status-high-bg text-status-high rounded-btn px-4 py-3 text-sm flex items-center gap-2">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          {{ errorMessage }}
        </div>

        <div v-if="isLoading" class="space-y-3 py-4" role="status">
          <div class="bg-sand animate-pulse rounded-btn h-11"></div>
          <div class="bg-sand animate-pulse rounded-btn h-11"></div>
          <span class="text-sm text-ink-2">Carregando dados...</span>
        </div>

        <form v-else @submit.prevent="updateProfile" class="space-y-5">
          <h2 class="text-xl font-semibold text-ink">Perfil</h2>
          <div>
            <label class="field-label" for="userName">Seu Mome</label>
            <input 
              id="userName"
              v-model="form.name" 
              type="text" 
              class="input"
              required
            >
          </div>
          
          <div>
            <label class="field-label" for="hotelName">Nome do Hotel ou Propriedade</label>
            <input 
              id="hotelName"
              v-model="form.hotel_name" 
              type="text" 
              class="input"
              required
            >
          </div>

          <div class="pt-5 border-t border-line flex flex-col-reverse sm:flex-row justify-end gap-2">
            <button 
              type="button" 
              @click="router.push('/dashboard')" 
              class="btn-ghost"
              :disabled="isSaving"
            >
              Cancelar
            </button>
            
            <button 
              type="submit" 
              class="btn-primary"
              :disabled="isSaving"
            >
              <svg v-if="isSaving" class="animate-spin -ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
              {{ isSaving ? 'Salvando...' : 'Salvar Alterações' }}
            </button>
          </div>
        </form>
      </div>

      <!-- Div de Assinatura -->
      <div v-if="!isLoading" class="card p-6 md:p-8 mt-4">
        <h2 class="text-xl font-semibold text-ink mb-4">Assinatura</h2>
        <div class="bg-sand rounded-btn p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p class="text-xs uppercase tracking-[0.1em] text-ink-2 font-semibold mb-1">Plano Atual</p>
            <p class="text-lg flex items-center gap-2 font-semibold" :class="isEffectivelyPremium ? 'text-gold-700' : 'text-ink'">
              {{ isEffectivelyPremium ? 'Premium ✦' : 'Trial' }}
            </p>
            <!-- Grace period notice (cancelled but active) -->
            <p v-if="cancelAtPeriodEnd && subscriptionEndsAt && isEffectivelyPremium" class="mt-1 text-sm text-status-low font-medium">
              ⏳ Cancelamento agendado — acesso Premium até <span class="tabular-nums">{{ formattedEndDate }}</span>
            </p>
            <!-- Active period notice (premium and not cancelled) -->
            <p v-else-if="!cancelAtPeriodEnd && subscriptionEndsAt && isEffectivelyPremium" class="mt-1 text-sm text-status-fair font-medium">
              ✨ Acesso válido até <span class="tabular-nums">{{ formattedEndDate }}</span>
            </p>
          </div>
          <!-- Only show cancel button if premium AND not already scheduled for cancellation -->
          <div v-if="isEffectivelyPremium && !cancelAtPeriodEnd">
            <button 
              type="button" 
              @click="cancelSubscription" 
              class="btn border border-status-high/40 bg-white text-status-high hover:bg-status-high-bg"
              :disabled="isCancelling"
            >
              <svg v-if="isCancelling" class="animate-spin -ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
              {{ isCancelling ? 'Cancelando...' : 'Cancelar Assinatura' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabaseClient'
import { hasActiveSubscription, formatSubscriptionEndDate } from '@/lib/subscriptionUtils'

const router = useRouter()

const form = ref({
  name: '',
  hotel_name: ''
})

const isLoading = ref(true)
const isSaving = ref(false)
const isCancelling = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const subscriptionStatus = ref('trial')
const cancelAtPeriodEnd = ref(false)
const subscriptionEndsAt = ref(null)
const isActive = ref(true)

const isEffectivelyPremium = computed(() =>
  hasActiveSubscription({
    subscription_status: subscriptionStatus.value,
    cancel_at_period_end: cancelAtPeriodEnd.value,
    premium_until: subscriptionEndsAt.value,
    is_active: isActive.value
  })
)

const formattedEndDate = computed(() => formatSubscriptionEndDate(subscriptionEndsAt.value))

onMounted(async () => {
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session?.user?.id) {
    // Redirecionar para login caso não esteja logado, protegendo a rota
    router.push('/login')
    return
  }

  try {
    const { data: userData, error } = await supabase
      .from('users')
      .select('name, hotel_name, subscription_status, cancel_at_period_end, premium_until, is_active')
      .eq('id', session.user.id)
      .single()

    if (error) throw error

    if (userData) {
      form.value.name = userData.name || ''
      form.value.hotel_name = userData.hotel_name || ''
      subscriptionStatus.value = userData.subscription_status || 'trial'
      cancelAtPeriodEnd.value = userData.cancel_at_period_end || false
      subscriptionEndsAt.value = userData.premium_until || null
      isActive.value = userData.is_active !== false
    }
  } catch (err) {
    errorMessage.value = 'Erro ao buscar dados da conta. Verifique sua conexão.'
    console.error(err)
  } finally {
    isLoading.value = false
  }
})

const updateProfile = async () => {
  isSaving.value = true
  successMessage.value = ''
  errorMessage.value = ''
  
  try {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user?.id) throw new Error('Usuário não autenticado')

    const { error } = await supabase
      .from('users')
      .update({ 
        name: form.value.name, 
        hotel_name: form.value.hotel_name 
      })
      .eq('id', session.user.id)

    if (error) throw error
    
    // Sucesso, avisa o front para re-renderizar headers (que são escutados via evento session ou recarregando via authState)
    // Para simplificar e garantir a atualização no header imediatamente, vamos disparar refresh de auth explicitamente:
    await supabase.auth.refreshSession()
    
    successMessage.value = 'Perfil atualizado com sucesso!'
    
    // Opcionalmente apagar a mensagem após alguns segundos
    setTimeout(() => {
      successMessage.value = ''
    }, 4000)
    
  } catch (err) {
    errorMessage.value = err.message || 'Houve um erro ao atualizar os dados'
    console.error(err)
  } finally {
    isSaving.value = false
  }
}

const cancelSubscription = async () => {
  if (!confirm('Você tem certeza que deseja cancelar sua assinatura Premium? Você continuará com acesso até o fim do período pago.')) return;

  isCancelling.value = true;
  successMessage.value = '';
  errorMessage.value = '';

  try {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    if (sessionError || !session?.user?.id) throw new Error('Usuário não autenticado');

    const backendUrl = import.meta.env.VITE_STRIPE_BACKEND_URL || 'http://localhost:3000';
    const response = await fetch(`${backendUrl}/api/stripe/cancel-subscription`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userId: session.user.id })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || data.message || 'Erro ao cancelar assinatura');
    }

    // Update local state — access remains until subscription_ends_at
    cancelAtPeriodEnd.value = true;
    if (data.subscription_ends_at) {
      subscriptionEndsAt.value = data.subscription_ends_at;
    }

    successMessage.value = subscriptionEndsAt.value
      ? `Cancelamento agendado. Seu acesso Premium vai até ${formatSubscriptionEndDate(subscriptionEndsAt.value)}.`
      : 'Cancelamento agendado. Você manterá o acesso até o fim do período pago.';
    
  } catch (err) {
    errorMessage.value = err.message || 'Erro de rede ao tentar cancelar a assinatura.';
    console.error(err);
  } finally {
    isCancelling.value = false;
  }
}
</script>
