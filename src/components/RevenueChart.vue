<template>
  <div class="w-full h-full min-h-[400px]">
    <Line v-if="chartData.labels.length > 0" :data="chartData" :options="chartOptions" />
    <div v-else class="text-ink-3 bg-white text-sm flex items-center justify-center h-full min-h-[400px] border-2 border-dashed border-line rounded-card">
      Nenhum dado para visualizar.
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler
} from 'chart.js'

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler
)

ChartJS.defaults.font.family = '"IBM Plex Sans", system-ui, sans-serif'
ChartJS.defaults.color = '#6B7280'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const isBand = (dataset) => dataset && dataset._band === true

const props = defineProps({
  dataset: {
    type: Array,
    required: true,
    default: () => []
  }
})

const chartData = computed(() => {
  if (!props.dataset || props.dataset.length === 0) {
    return { labels: [], datasets: [] }
  }

  const labels = props.dataset.map(row => row.datas)
  
  // Extract all keys except 'datas' and 'meu hotel'
  const competitors = Object.keys(props.dataset[0]).filter(k => k !== 'datas' && k !== 'meu hotel')

  // Colors mapping for dynamically assigned competitors
  const compColors = ['#7C8DA6', '#5E7A8C', '#A3B4C8', '#B9A89A', '#8E9BB0', '#6F8797', '#C4B6A8']

  const datasets = [
    {
      label: 'Minha Hospedagem',
      data: props.dataset.map(row => row['meu hotel']),
      borderColor: '#C8A15A', // Gold (Meu hotel)
      backgroundColor: '#C8A15A',
      borderWidth: 3,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderWidth: 2.5,
      tension: 0.35,
      order: 0
    }
  ]

  competitors.forEach((comp, index) => {
    const color = compColors[index % compColors.length]
    datasets.push({
      label: comp,
      data: props.dataset.map(row => row[comp]),
      borderColor: color,
      backgroundColor: color,
      borderWidth: 1.5,
      tension: 0.35,
      borderDash: [4, 4],
      pointRadius: 0,
      pointHoverRadius: 4,
      order: 1
    })
  })

  // Faixa do mercado (somente visual): mín. e máx. dos concorrentes por data
  const bandRange = props.dataset.map(row => {
    const values = competitors
      .map(c => row[c])
      .filter(v => v !== null && v !== undefined && v !== '' && !isNaN(Number(v)))
      .map(Number)
    return values.length ? [Math.min(...values), Math.max(...values)] : [null, null]
  })

  datasets.push(
    {
      label: 'Faixa do mercado (mín.)',
      _band: true,
      data: bandRange.map(r => r[0]),
      borderWidth: 0,
      pointRadius: 0,
      pointHoverRadius: 0,
      backgroundColor: 'rgba(31, 58, 99, 0.08)',
      fill: false,
      tension: 0.35,
      order: 2
    },
    {
      label: 'Faixa do mercado (máx.)',
      _band: true,
      data: bandRange.map(r => r[1]),
      borderWidth: 0,
      pointRadius: 0,
      pointHoverRadius: 0,
      backgroundColor: 'rgba(31, 58, 99, 0.08)',
      fill: '-1',
      tension: 0.35,
      order: 2
    }
  )

  return { labels, datasets }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'index',
    intersect: false
  },
  plugins: {
    legend: {
      position: 'top',
      align: 'end',
      labels: {
        color: '#4A5568',
        usePointStyle: true,
        pointStyle: 'line',
        boxWidth: 14,
        font: { size: 12 },
        filter: (item, data) => !isBand(data.datasets[item.datasetIndex])
      }
    },
    tooltip: {
      mode: 'index',
      intersect: false,
      backgroundColor: '#0B1F3A',
      titleColor: '#9FB0C8',
      bodyColor: '#FFFFFF',
      padding: 12,
      cornerRadius: 8,
      displayColors: true,
      boxPadding: 4,
      filter: (item) => !isBand(item.dataset),
      callbacks: {
        label: (ctx) => {
          const v = ctx.parsed.y
          return `${ctx.dataset.label}: ${v === null || v === undefined || isNaN(v) ? '—' : brl.format(v)}`
        }
      }
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      },
      border: {
        display: false
      },
      ticks: {
        color: '#6B7280',
        font: { size: 11 }
      }
    },
    y: {
      grid: {
        color: '#EFEAE0'
      },
      border: {
        display: false
      },
      ticks: {
        color: '#6B7280',
        font: { size: 11 },
        callback: (value) => brl.format(value)
      }
    }
  }
}
</script>
