<template>
  <div>
    <!-- Floating Button -->
    <button 
      ref="triggerButton"
      @click="isOpen = true"
      class="fixed bottom-6 right-6 z-40 w-14 h-14 grid place-items-center rounded-full bg-navy-900 text-gold-500 shadow-modal hover:bg-navy-800 transition-colors focus-visible:ring-gold-500/40"
      aria-label="Abrir insights do Horizon AI"
      aria-haspopup="dialog"
    >
      <BotIcon class="w-6 h-6" aria-hidden="true" />
    </button>

    <!-- Modal -->
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/55 backdrop-blur-sm"
      @click.self="closeModal"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-modal-title"
        class="bg-white rounded-modal shadow-modal w-full max-w-[620px] h-[80vh] max-h-[760px] overflow-hidden flex flex-col"
      >
        
        <!-- Header -->
        <div class="px-5 sm:px-7 py-5 sm:py-6 border-b border-line flex justify-between items-start gap-4">
          <div>
            <span class="pill-ai">✦ Horizon IA</span>
            <h3 id="ai-modal-title" class="mt-2 text-[22px] font-semibold tracking-[-0.01em] text-ink">Insights do Horizon AI</h3>
          </div>
          <button
            ref="closeButton"
            @click="closeModal"
            class="w-10 h-10 -mr-2 grid place-items-center rounded-btn text-ink-3 hover:text-ink hover:bg-sand transition-colors"
            aria-label="Fechar"
          >
            <XIcon class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <!-- Chat Area -->
        <div class="flex-1 px-5 sm:px-7 py-6 overflow-y-auto space-y-4 bg-white" aria-live="polite">
          <div v-for="(msg, i) in messages" :key="i" class="flex" :class="msg.role === 'user' ? 'justify-end' : 'justify-start'">
            <div 
              class="text-sm leading-relaxed"
              :class="msg.role === 'user'
                ? 'max-w-[85%] bg-navy-900 text-white rounded-2xl rounded-tr-md px-4 py-3'
                : 'w-full border border-line rounded-xl p-4'"
            >
              <div v-if="msg.role === 'ai'" class="flex items-center gap-2.5 mb-3 pb-3 border-b border-line">
                <span class="w-8 h-8 rounded-lg bg-gold-100 text-gold-700 grid place-items-center shrink-0">
                  <SparklesIcon class="w-4 h-4" aria-hidden="true" />
                </span>
                <span class="font-semibold text-sm text-ink">Horizon AI</span>
              </div>
              <div 
                class="prose prose-sm max-w-none prose-p:leading-relaxed prose-headings:font-semibold prose-hr:my-5"
                :class="msg.role === 'user' ? 'prose-invert' : 'prose-horizon'"
                v-html="msg.content"
              ></div>
            </div>
          </div>
          <div v-if="isLoading" class="space-y-3" role="status">
            <div class="bg-sand animate-pulse rounded-xl h-16"></div>
            <div class="bg-sand animate-pulse rounded-xl h-16"></div>
            <div class="bg-sand animate-pulse rounded-xl h-16"></div>
            <p class="text-sm text-ink-2">Analisando o mercado…</p>
          </div>
        </div>

        <!-- Aviso fixo + download dos preços ajustados (sempre visível, fora da rolagem) -->
        <div class="px-5 sm:px-7 py-3 border-t border-line bg-ivory space-y-2.5">
          <PriceDisclaimer compact />
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs text-ink-3">
              {{ hasData ? 'Preços na faixa saudável do mercado (−15% a +20% da média).' : 'Importe um CSV no painel para baixar os preços ajustados.' }}
            </span>
            <button
              type="button"
              class="btn-ghost px-3 py-1.5 text-sm"
              :disabled="!hasData"
              @click="downloadAdjustedPrices(props.datasetContext)"
            >
              <DownloadIcon class="w-4 h-4" aria-hidden="true" />
              <span>Baixar preços ajustados (CSV)</span>
            </button>
          </div>
        </div>

        <!-- Input Area -->
        <div class="bg-sand px-5 sm:px-7 py-4 border-t border-line">
          <form v-if="!isTrialUser" @submit.prevent="sendMessage" class="flex gap-2">
            <label for="ai-input" class="sr-only">Mensagem para o Horizon AI</label>
            <input 
              id="ai-input"
              v-model="inputRaw" 
              type="text" 
              placeholder="Pergunte sobre sua estratégia..." 
              class="input flex-1 bg-white"
              :disabled="isLoading"
            />
            <button 
              type="submit" 
              class="btn-primary px-3.5"
              :disabled="!inputRaw.trim() || isLoading"
              aria-label="Enviar mensagem"
            >
              <SendIcon class="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
          <div v-else class="flex flex-col sm:flex-row sm:items-center gap-4">
            <div class="flex items-start gap-3 flex-1">
              <span class="w-10 h-10 rounded-xl bg-gold-100 text-gold-700 grid place-items-center shrink-0">
                <LockIcon class="w-5 h-5" aria-hidden="true" />
              </span>
              <p class="text-sm text-ink-2">
                <span class="block text-base font-semibold text-ink">Assinatura Premium Necessária</span>
                para enviar mensagens e conversar com a Inteligência Artificial.
              </p>
            </div>
            <button @click="handleUpgrade" class="btn-gold sm:shrink-0" :disabled="isCheckoutLoading">
              {{ isCheckoutLoading ? 'Redirecionando...' : 'Fazer Upgrade Agora' }}
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'
import { Bot as BotIcon, X as XIcon, Sparkles as SparklesIcon, Send as SendIcon, Lock as LockIcon, Download as DownloadIcon } from 'lucide-vue-next'
import PriceDisclaimer from '@/components/PriceDisclaimer.vue'
import { downloadAdjustedPrices } from '@/lib/adjustedPrices'

import { marked } from 'marked'
import { authPost, AuthRequiredError } from '@/lib/apiClient'

const props = defineProps({
  datasetContext: {
    type: Array,
    default: () => []
  },
  isTrialUser: {
    type: Boolean,
    default: true
  }
})

const hasData = computed(() => props.datasetContext.length > 0)

const isOpen = ref(false)
const isLoading = ref(false)
const isCheckoutLoading = ref(false)
const inputRaw = ref('')

// --- Comportamento apenas de UI (Esc, clique no overlay, foco) ---
const triggerButton = ref(null)
const closeButton = ref(null)

const closeModal = () => {
  isOpen.value = false
}

const onKeydown = (e) => {
  if (e.key === 'Escape') closeModal()
}

watch(isOpen, async (open) => {
  if (open) {
    document.addEventListener('keydown', onKeydown)
    await nextTick()
    closeButton.value?.focus()
  } else {
    document.removeEventListener('keydown', onKeydown)
    await nextTick()
    triggerButton.value?.focus()
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
})

const messages = ref([
  { role: 'ai', content: 'Olá! Faça o upload dos seus dados e me pergunte sobre a melhor diária para o seu hotel, pousada ou Airbnb.' }
])

const sendMessage = async () => {
  if (!inputRaw.value.trim() || isLoading.value) return

  const userMsg = inputRaw.value
  messages.value.push({ role: 'user', content: userMsg })
  inputRaw.value = ''
  isLoading.value = true

  try {
    if (props.isTrialUser) {
      setTimeout(() => {
        messages.value.push({ 
          role: 'ai', 
          content: `### Acesso Restrito: Plano Pro Necessário
---
Para liberar o **Horizon AI** e receber análises avançadas das suas diárias, você precisa de uma assinatura ativa.

**Faça o upgrade agora por R$ 49,90 para desbloquear:**
* Insights ilimitados
* Análise de competidores
* Recomendações de diária para cada data

<br>
**Clique no botão de Upgrade abaixo para prosseguir.**` 
        })
        isLoading.value = false
      }, 1000)
      return
    }

    const geminiResponse = await authPost('/api/gemini/generate', {
      userMsg,
      datasetContext: props.datasetContext
    })

    if (!geminiResponse.ok) {
      const errData = await geminiResponse.json().catch(() => ({}))
      throw new Error(errData.error || `Erro HTTP ${geminiResponse.status}`)
    }

    const { text } = await geminiResponse.json();
    const formattedHtmlText = marked.parse(text)

    messages.value.push({ 
      role: 'ai', 
      content: formattedHtmlText 
    })

  } catch (error) {
    if (error instanceof AuthRequiredError) {
      closeModal()
      return
    }
    console.error("Gemini AI Error:", error);
    messages.value.push({ role: 'ai', content: `Erro ao conectar à inteligência artificial: ${error.message || 'Verifique o console para mais detalhes.'}` })
  } finally {
    isLoading.value = false
  }
}

const handleUpgrade = async () => {
  isCheckoutLoading.value = true
  try {
    // O server identifica quem paga pelo token da sessão (sem userId no corpo).
    const response = await authPost('/api/stripe/create-checkout-session')

    const data = await response.json()

    if (response.ok && data.url) {
      // Redirect to Stripe Checkout
      window.location.href = data.url
    } else {
      console.error("Failed to create checkout session:", data)
      alert("Erro ao criar sessão de pagamento: " + (data.error || "Tente novamente."))
    }
  } catch (err) {
    if (err instanceof AuthRequiredError) {
      closeModal()
      return
    }
    console.error("Payment request error:", err)
    alert("Erro de rede ao tentar criar o pagamento.")
  } finally {
    isCheckoutLoading.value = false
  }
}
</script>
