<template>
  <div class="flex-1 flex flex-col bg-ivory text-ink">

    <!-- Hero de confirmação -->
    <section class="bg-white border-b border-line py-14 px-5 md:px-8">
      <div class="max-w-2xl mx-auto text-center">

        <!-- Estado: Processando -->
        <div v-if="isLoading" class="flex flex-col items-center gap-4" role="status">
          <svg class="animate-spin h-12 w-12 text-navy-700" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <h1 class="text-[28px] md:text-[32px] font-semibold tracking-[-0.015em]">Ativando sua assinatura...</h1>
          <p class="text-ink-2">Por favor, não feche esta página. Estamos confirmando seu pagamento.</p>
        </div>

        <!-- Estado: Sucesso -->
        <div v-else-if="success" class="flex flex-col items-center gap-4">
          <div class="w-20 h-20 bg-status-fair-bg rounded-full grid place-items-center mb-2">
            <svg class="w-10 h-10 text-status-fair" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <p class="eyebrow">Premium ativado</p>
          <h1 class="text-[32px] md:text-[40px] font-semibold tracking-[-0.02em]">Bem-vindo ao Premium! <span class="text-gold-700">✦</span></h1>
          <p class="text-[17px] text-ink-2 max-w-md">Sua assinatura foi ativada com sucesso. Agora você tem acesso completo a todos os recursos do Horizon Revenue.</p>
          <p class="text-sm text-ink-3">Redirecionando para o Dashboard em instantes...</p>
        </div>

        <!-- Estado: Pagamento recebido, confirmação do Stripe ainda a caminho -->
        <div v-else-if="pending" class="flex flex-col items-center gap-4" role="status">
          <div class="w-20 h-20 bg-gold-100 rounded-full grid place-items-center mb-2">
            <svg class="w-10 h-10 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <h1 class="text-[28px] md:text-[32px] font-semibold tracking-[-0.015em]">Pagamento recebido</h1>
          <p class="text-ink-2 max-w-md">A confirmação do Premium ainda está chegando. Isso costuma levar menos de um minuto; o acesso é liberado automaticamente.</p>
          <button @click="router.push('/dashboard')" class="btn-primary mt-4">
            Ir para o Dashboard
          </button>
        </div>

        <!-- Estado: Erro -->
        <div v-else class="flex flex-col items-center gap-4" role="alert">
          <div class="w-20 h-20 bg-status-high-bg rounded-full grid place-items-center mb-2">
            <svg class="w-10 h-10 text-status-high" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </div>
          <h1 class="text-[28px] md:text-[32px] font-semibold tracking-[-0.015em]">Algo deu errado</h1>
          <p class="text-ink-2 max-w-md">{{ errorMessage }}</p>
          <button @click="router.push('/dashboard')" class="btn-primary mt-4">
            Voltar ao Dashboard
          </button>
        </div>

      </div>
    </section>

    <!-- Conteúdo editorial: O que você desbloqueou -->
    <section class="py-16 px-5 md:px-8 bg-ivory">
      <div class="max-w-content mx-auto">
        <h2 class="text-[24px] md:text-[28px] font-semibold tracking-[-0.015em] mb-10 text-center">O que está incluído no seu plano Premium</h2>
        <div class="grid md:grid-cols-3 gap-4">

          <div class="card p-6">
            <div class="w-11 h-11 rounded-xl bg-gold-100 text-gold-700 grid place-items-center mb-4">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
            </div>
            <h3 class="text-lg font-semibold text-ink mb-2">Análise Comparativa Completa</h3>
            <p class="text-ink-2 text-sm leading-relaxed">Visualize graficamente sua tarifa versus múltiplos concorrentes e identifique oportunidades de receita em tempo real.</p>
          </div>

          <div class="card p-6">
            <div class="w-11 h-11 rounded-xl bg-gold-100 text-gold-700 grid place-items-center mb-4">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            <h3 class="text-lg font-semibold text-ink mb-2">IA de Revenue Management</h3>
            <p class="text-ink-2 text-sm leading-relaxed">Seu assistente de IA analisa seus dados e gera recomendações precisas de ajuste de tarifa para você faturar mais com cada noite disponível.</p>
          </div>

          <div class="card p-6">
            <div class="w-11 h-11 rounded-xl bg-gold-100 text-gold-700 grid place-items-center mb-4">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <h3 class="text-lg font-semibold text-ink mb-2">Monitoramento Contínuo</h3>
            <p class="text-ink-2 text-sm leading-relaxed">Importações ilimitadas de planilhas CSV para monitorar o mercado quantas vezes precisar, sem restrições.</p>
          </div>

        </div>
      </div>
    </section>

    <!-- Dica de como começar -->
    <section class="py-12 px-5 md:px-8 bg-white border-t border-line">
      <div class="max-w-3xl mx-auto">
        <h2 class="text-xl font-semibold mb-6">Como aproveitar ao máximo o Horizon Revenue</h2>
        <ol class="space-y-4">
          <li class="flex items-start gap-4">
            <span class="bg-navy-900 text-gold-500 text-sm font-semibold w-7 h-7 grid place-items-center rounded-full shrink-0 mt-0.5 tabular-nums">1</span>
            <div>
              <strong class="block font-semibold text-ink">Prepare sua planilha CSV</strong>
              <span class="text-ink-2 text-sm">Organize seus dados com as colunas: <code class="bg-sand px-1 rounded text-xs">Datas</code>, <code class="bg-sand px-1 rounded text-xs">Minha Hospedagem</code> e uma coluna para cada concorrente. Consulte a <router-link to="/docs" class="text-navy-700 font-medium underline underline-offset-2 hover:text-navy-900">documentação de formatação</router-link> para o formato exato.</span>
            </div>
          </li>
          <li class="flex items-start gap-4">
            <span class="bg-navy-900 text-gold-500 text-sm font-semibold w-7 h-7 grid place-items-center rounded-full shrink-0 mt-0.5 tabular-nums">2</span>
            <div>
              <strong class="block font-semibold text-ink">Importe seus dados no Dashboard</strong>
              <span class="text-ink-2 text-sm">Arraste e solte o arquivo diretamente na área de upload do Dashboard. O gráfico é gerado automaticamente em segundos.</span>
            </div>
          </li>
          <li class="flex items-start gap-4">
            <span class="bg-navy-900 text-gold-500 text-sm font-semibold w-7 h-7 grid place-items-center rounded-full shrink-0 mt-0.5 tabular-nums">3</span>
            <div>
              <strong class="block font-semibold text-ink">Consulte a IA para decisões estratégicas</strong>
              <span class="text-ink-2 text-sm">Clique no botão de IA no Dashboard e descreva sua situação. O assistente analisará seus dados e sugerirá ajustes de tarifa com justificativa técnica.</span>
            </div>
          </li>
        </ol>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabaseClient'
import { hasActiveSubscription } from '@/lib/subscriptionUtils'

const router = useRouter()
const isLoading = ref(true)
const success = ref(false)
const pending = ref(false)
const errorMessage = ref('')

// O Premium é gravado só pelo server (webhook do Stripe). Aqui apenas
// esperamos a confirmação chegar, lendo a própria linha (RLS: só leitura).
const POLL_ATTEMPTS = 8
const POLL_INTERVAL_MS = 2500
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

onMounted(async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession()

    if (!session?.user?.id) {
      throw new Error('Usuário não autenticado. Faça login para validar seu pagamento.')
    }

    for (let attempt = 0; attempt < POLL_ATTEMPTS; attempt++) {
      const { data: userData, error } = await supabase
        .from('users')
        .select('subscription_status, premium_until, is_active')
        .eq('id', session.user.id)
        .single()

      if (error) throw error

      if (hasActiveSubscription(userData)) {
        success.value = true
        setTimeout(() => {
          router.push('/dashboard')
        }, 4000)
        return
      }

      if (attempt < POLL_ATTEMPTS - 1) await wait(POLL_INTERVAL_MS)
    }

    pending.value = true
  } catch (err) {
    console.error(err)
    errorMessage.value = err.message || 'Ocorreu um erro ao confirmar sua assinatura. Entre em contato com o suporte.'
  } finally {
    isLoading.value = false
  }
})
</script>
