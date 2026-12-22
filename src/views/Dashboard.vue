<template>
  <div class="flex-1 w-full">
    <div class="max-w-content mx-auto px-5 md:px-8 py-8 md:py-10">
      <!-- Cabeçalho da página -->
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-6">
        <div>
          <p class="eyebrow">Revenue Management</p>
          <h1 class="mt-2 text-[28px] md:text-[32px] font-semibold tracking-[-0.015em] text-ink">Posicionamento de tarifas</h1>
          <p class="mt-1 text-ink-2">
            <template v-if="revenueData.length > 0">
              <span class="tabular-nums">{{ revenueData.length }}</span> datas importadas · compare suas diárias com o mercado
            </template>
            <template v-else>Importe um CSV para comparar suas diárias com o mercado.</template>
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <router-link to="/docs" class="btn-ghost">
            Formatação do CSV <span aria-hidden="true">&rarr;</span>
          </router-link>
          <button
            v-if="revenueData.length > 0"
            type="button"
            class="btn-gold"
            @click="handleDownload"
          >
            <DownloadIcon class="w-4 h-4" aria-hidden="true" />
            <span>Baixar preços ajustados</span>
          </button>
          <UploadDropzone v-if="revenueData.length > 0" @data-parsed="handleDataParsed" />
        </div>
      </div>

      <!-- Aviso fixo sobre variação de preços e sugestões da IA -->
      <PriceDisclaimer class="mb-6" />

      <!-- Estado vazio -->
      <div
        v-if="revenueData.length === 0"
        class="border-2 border-dashed border-line bg-white rounded-card px-6 py-16 flex flex-col items-center text-center"
      >
        <div class="w-12 h-12 rounded-xl bg-sand text-navy-700 grid place-items-center mb-4">
          <FileSpreadsheetIcon class="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 class="text-xl font-semibold text-ink">Nenhum dado importado ainda</h2>
        <p class="mt-2 text-sm text-ink-2 max-w-md">
          Envie uma planilha CSV com suas diárias e as dos concorrentes para gerar o gráfico de posicionamento e a tabela por data.
        </p>
        <div class="mt-6">
          <UploadDropzone @data-parsed="handleDataParsed">Importar CSV</UploadDropzone>
        </div>
      </div>

      <template v-else>
        <!-- KPIs -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div class="card p-5">
            <p class="text-xs uppercase tracking-[0.1em] text-ink-3 font-semibold">Sua diária média</p>
            <p class="mt-2 text-[24px] md:text-[28px] leading-tight font-medium tabular-nums text-ink">{{ formatBRL(myAverage) }}</p>
            <p class="mt-1.5 text-xs font-semibold text-ink-3">Minha hospedagem</p>
          </div>
          <div class="card p-5">
            <p class="text-xs uppercase tracking-[0.1em] text-ink-3 font-semibold">Média do mercado</p>
            <p class="mt-2 text-[24px] md:text-[28px] leading-tight font-medium tabular-nums text-ink">{{ formatBRL(marketAverage) }}</p>
            <p class="mt-1.5 text-xs font-semibold text-ink-3">
              <span class="tabular-nums">{{ competitors.length }}</span> {{ competitors.length === 1 ? 'concorrente' : 'concorrentes' }}
            </p>
          </div>
          <div class="card p-5">
            <p class="text-xs uppercase tracking-[0.1em] text-ink-3 font-semibold">Índice de preço</p>
            <p class="mt-2 text-[24px] md:text-[28px] leading-tight font-medium tabular-nums text-ink">{{ priceIndex ?? '—' }}</p>
            <p class="mt-1.5 text-xs font-semibold" :class="statusTextClass[priceIndexStatus] || 'text-ink-3'">{{ priceIndexCaption }}</p>
          </div>
          <div class="card p-5">
            <p class="text-xs uppercase tracking-[0.1em] text-ink-3 font-semibold">Dias fora da faixa</p>
            <p class="mt-2 text-[24px] md:text-[28px] leading-tight font-medium tabular-nums text-ink">{{ outOfRangeDays }}</p>
            <p class="mt-1.5 text-xs font-semibold text-ink-3">
              de <span class="tabular-nums">{{ revenueData.length }}</span> datas analisadas
            </p>
          </div>
        </div>

        <!-- Main Chart Area -->
        <div class="card p-5 md:p-6 w-full flex flex-col mb-4">
          <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
            <h2 class="text-xl font-semibold text-ink">Minha hospedagem vs. mercado</h2>

            <!-- Month View Pagination Controls -->
            <div class="flex items-center gap-2">
              <button 
                @click="prevPage" 
                :disabled="currentPage === 0"
                class="btn-ghost px-3 py-1.5"
                aria-label="Período anterior"
              >
                <span aria-hidden="true">&larr;</span> Anterior
              </button>
              <span class="text-sm font-medium text-ink-2 min-w-[150px] text-center tabular-nums">
                {{ periodLabel }}
              </span>
              <button 
                @click="nextPage" 
                :disabled="(currentPage + 1) * 30 >= revenueData.length"
                class="btn-ghost px-3 py-1.5"
                aria-label="Próximo período"
              >
                Próximo <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
          <div class="flex-1">
            <RevenueChart :dataset="paginatedChartData" class="h-[420px]" />
          </div>
        </div>

        <!-- Data Table Area -->
        <div class="card overflow-hidden w-full">
          <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 px-5 md:px-6 py-5">
            <h2 class="text-xl font-semibold text-ink">Dados por data</h2>

            <!-- Legenda de Cores -->
            <ul class="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-2" aria-label="Legenda de status">
              <li class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-sm bg-status-high" aria-hidden="true"></span>
                +20% acima da média · risco de perder reservas
              </li>
              <li class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-sm bg-status-fair" aria-hidden="true"></span>
                Em linha com o mercado
              </li>
              <li class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-sm bg-status-low" aria-hidden="true"></span>
                −15% abaixo · receita na mesa
              </li>
            </ul>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse min-w-max text-sm">
              <thead>
                <tr class="bg-sand border-y border-line">
                  <th scope="col" class="th px-5 md:px-6 py-3 whitespace-nowrap">Data</th>
                  <th scope="col" class="th px-5 md:px-6 py-3 text-right whitespace-nowrap">Minha Hospedagem</th>
                  <th v-for="comp in competitors" :key="comp" scope="col" class="th px-5 md:px-6 py-3 text-right whitespace-nowrap">{{ comp }}</th>
                </tr>
              </thead>
              <tbody class="text-ink tabular-nums">
                <tr 
                  v-for="(row, index) in revenueData" 
                  :key="index"
                  class="border-b border-line last:border-b-0 hover:bg-ivory transition-colors"
                >
                  <td class="px-5 md:px-6 py-3.5 font-medium whitespace-nowrap">{{ formatDate(row.datas) }}</td>
                  <td class="px-5 md:px-6 py-3.5 text-right whitespace-nowrap">
                    <span
                      class="inline-block rounded-md px-2 py-0.5 font-semibold"
                      :class="getPriceClass(row)"
                      :title="getPriceLabel(row)"
                      :aria-label="getPriceLabel(row) ? `R$ ${row['meu hotel']} · ${getPriceLabel(row)}` : undefined"
                    >R$ {{ row['meu hotel'] }}</span>
                  </td>
                  <td v-for="comp in competitors" :key="comp" class="px-5 md:px-6 py-3.5 text-right text-ink-2 whitespace-nowrap">R$ {{ row[comp] }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>
    </div>
    
    <AiInsightsModal :datasetContext="revenueData" :isTrialUser="isTrialUser" />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import RevenueChart from '@/components/RevenueChart.vue'
import UploadDropzone from '@/components/UploadDropzone.vue'
import AiInsightsModal from '@/components/AiInsightsModal.vue'
import PriceDisclaimer from '@/components/PriceDisclaimer.vue'
import { FileSpreadsheet as FileSpreadsheetIcon, Download as DownloadIcon } from 'lucide-vue-next'
import { supabase } from '@/lib/supabaseClient'
import { hasActiveSubscription } from '@/lib/subscriptionUtils'
import { competitorKeys, adjustRow, downloadAdjustedPrices } from '@/lib/adjustedPrices'

const revenueData = ref([])
const isTrialUser = ref(true)

// Pagination State
const currentPage = ref(0)
const itemsPerPage = 30

const paginatedChartData = computed(() => {
  const start = currentPage.value * itemsPerPage
  const end = start + itemsPerPage
  return revenueData.value.slice(start, end)
})

const periodLabel = computed(() => {
  if (paginatedChartData.value.length === 0) return ''
  const first = paginatedChartData.value[0].datas
  const last = paginatedChartData.value[paginatedChartData.value.length - 1].datas
  return `${first} a ${last}`
})

const prevPage = () => {
  if (currentPage.value > 0) currentPage.value--
}

const nextPage = () => {
  if ((currentPage.value + 1) * itemsPerPage < revenueData.value.length) {
    currentPage.value++
  }
}

const formatDate = (val) => {
  if (!val) return '';
  const str = String(val);
  
  if (str.includes('-')) {
    const parts = str.split('-');
    if (parts.length === 3 && parts[0].length === 4) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
  }
  
  const d = new Date(str);
  if (!isNaN(d.getTime())) {
    const day = String(d.getUTCDate()).padStart(2, '0');
    const month = String(d.getUTCMonth() + 1).padStart(2, '0');
    const year = d.getUTCFullYear();
    return `${day}/${month}/${year}`;
  }
  return str;
};

const competitors = computed(() => competitorKeys(revenueData.value))

// Classifica o preço do meu hotel vs. média dos concorrentes (limites inalterados: +20% / -15%).
// Só as cores usam a faixa; o arquivo de preços ajustados sugere a média aproximada (src/lib/adjustedPrices.js).
const getPriceStatus = (row) => adjustRow(row, competitors.value).status

const handleDownload = () => downloadAdjustedPrices(revenueData.value)

const statusChipClass = {
  high: 'bg-status-high-bg text-status-high',
  fair: 'bg-status-fair-bg text-status-fair',
  low: 'bg-status-low-bg text-status-low'
}

const statusTextClass = {
  high: 'text-status-high',
  fair: 'text-status-fair',
  low: 'text-status-low'
}

const statusLabel = {
  high: 'Acima da média do mercado (+20%) · risco de perder reservas',
  fair: 'Em linha com o mercado',
  low: 'Abaixo da média do mercado (−15%) · receita na mesa'
}

const getPriceClass = (row) => {
  const status = getPriceStatus(row)
  return status ? statusChipClass[status] : 'text-ink'
}

const getPriceLabel = (row) => {
  const status = getPriceStatus(row)
  return status ? statusLabel[status] : undefined
}

// --- KPIs (derivados do revenueData já carregado; sem nova API) ---
const toValidNumber = (v) => {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return isNaN(n) ? null : n
}

const average = (values) => {
  const valid = values.map(toValidNumber).filter(v => v !== null)
  if (valid.length === 0) return null
  return valid.reduce((a, b) => a + b, 0) / valid.length
}

const myAverage = computed(() => average(revenueData.value.map(row => row['meu hotel'])))

const marketAverage = computed(() =>
  average(revenueData.value.flatMap(row => competitors.value.map(c => row[c])))
)

const priceIndex = computed(() => {
  if (myAverage.value === null || !marketAverage.value) return null
  return Math.round(myAverage.value / marketAverage.value * 100)
})

const priceIndexStatus = computed(() => {
  if (myAverage.value === null || !marketAverage.value) return null
  const diff = (myAverage.value - marketAverage.value) / marketAverage.value
  if (diff > 0.20) return 'high'
  if (diff < -0.15) return 'low'
  return 'fair'
})

const priceIndexCaption = computed(() => {
  if (priceIndex.value === null) return 'Sem dados suficientes'
  const pts = priceIndex.value - 100
  if (pts === 0) return 'Em linha com o mercado'
  return `${Math.abs(pts)} pts ${pts > 0 ? 'acima' : 'abaixo'} do mercado`
})

const outOfRangeDays = computed(() =>
  revenueData.value.filter(row => {
    const status = getPriceStatus(row)
    return status === 'high' || status === 'low'
  }).length
)

const brlFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const formatBRL = (v) => (v === null || v === undefined ? '—' : brlFormatter.format(v))

onMounted(async () => {
  const { data: { session } } = await supabase.auth.getSession()
  
  if (session?.user?.id) {
    const { data: userData, error } = await supabase
      .from('users')
      .select('subscription_status, cancel_at_period_end, premium_until, is_active')
      .eq('id', session.user.id)
      .single()

    if (!error && userData) {
      isTrialUser.value = !hasActiveSubscription(userData)
    } else {
      isTrialUser.value = true
    }
  }
})

const handleDataParsed = (data) => {
  revenueData.value = data
  currentPage.value = 0 // Resetar para a primeira página (primeiro mês) ao subir novo CSV
}
</script>
