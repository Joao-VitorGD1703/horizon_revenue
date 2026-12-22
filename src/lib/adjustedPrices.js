import Papa from 'papaparse'

// Faixa saudável em relação à média dos concorrentes (usada nas cores do painel).
export const PRICE_BAND = { high: 0.20, low: -0.15 }

// Aviso fixo mostrado no painel e no chat da IA.
export const PRICE_DISCLAIMER_TITLE = 'Os preços mudam o tempo todo'
export const PRICE_DISCLAIMER_TEXT =
  'Demanda, feriados, eventos e a própria concorrência mudam o mercado a cada dia. ' +
  'Os preços ajustados e as sugestões da IA são um ponto de partida e podem conter imprecisões: ' +
  'revise os valores antes de aplicá-los no seu sistema ou anúncio.'

const DATE_KEY = 'datas'
const MY_KEY = 'meu hotel'

const toNumber = (v) => {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

export const competitorKeys = (rows) => {
  if (!rows?.length) return []
  return Object.keys(rows[0]).filter((k) => k !== DATE_KEY && k !== MY_KEY)
}

// 'high' | 'low' | 'fair' | null (sem dados suficientes)
export const priceStatus = (myPrice, marketAverage) => {
  if (myPrice === null || !marketAverage) return null
  const diff = (myPrice - marketAverage) / marketAverage
  if (diff > PRICE_BAND.high) return 'high'
  if (diff < PRICE_BAND.low) return 'low'
  return 'fair'
}

// Média dos concorrentes do dia (ignora células vazias e valores zerados/negativos).
export const marketAverageOf = (row, competitors) => {
  const prices = competitors.map((c) => toNumber(row[c])).filter((p) => p !== null && p > 0)
  if (prices.length === 0) return null
  return prices.reduce((a, b) => a + b, 0) / prices.length
}

// Preços ajustados terminam em múltiplos de R$ 5 (ex.: média 237,33 → 235).
export const PRICE_STEP = 5

// Média aproximada: arredonda a média para o múltiplo de R$ 5 mais próximo (mínimo R$ 5).
export const approximateAverage = (marketAverage, step = PRICE_STEP) => {
  if (!marketAverage) return null
  return Math.max(step, Math.round(marketAverage / step) * step)
}

// Preço ajustado: em toda data com concorrentes, sugere a média aproximada do mercado naquele dia.
// Sem concorrentes no dia, mantém a sua diária (não há base para sugerir outra).
export const adjustRow = (row, competitors) => {
  const current = toNumber(row[MY_KEY])
  const marketAverage = marketAverageOf(row, competitors)
  const status = priceStatus(current, marketAverage)
  const adjusted = marketAverage ? approximateAverage(marketAverage) : current

  const changePct = current && adjusted !== null ? ((adjusted - current) / current) * 100 : null
  let action = null
  if (marketAverage) {
    if (current === null) action = 'missing'
    else if (adjusted < current) action = 'down'
    else if (adjusted > current) action = 'up'
    else action = 'keep'
  }
  return { date: row[DATE_KEY], current, marketAverage, adjusted, changePct, status, action }
}

const ACTION_TEXT = {
  down: 'Acima da média: reduzir',
  up: 'Abaixo da média: aumentar',
  keep: 'Já está na média: manter',
  missing: 'Sem a sua diária: usar a média',
}

const round = (n, digits) => (n === null ? '' : Number(n.toFixed(digits)))

export const buildAdjustedPricesCsv = (rows) => {
  const competitors = competitorKeys(rows)
  const columns = [
    'Data',
    'Minha diária atual',
    'Média dos concorrentes',
    'Preço ajustado sugerido',
    'Variação sugerida (%)',
    'Situação',
    ...competitors,
  ]
  const data = rows.map((row) => {
    const r = adjustRow(row, competitors)
    return [
      r.date ?? '',
      r.current ?? '',
      round(r.marketAverage, 2),
      r.adjusted ?? '',
      round(r.changePct, 1),
      ACTION_TEXT[r.action] || 'Sem concorrentes: mantida',
      ...competitors.map((c) => toNumber(row[c]) ?? ''),
    ]
  })
  // escapeFormulae: nomes de concorrentes vêm da planilha do usuário; evita fórmula ao abrir no Excel.
  return Papa.unparse({ fields: columns, data }, { escapeFormulae: true })
}

export const downloadAdjustedPrices = (rows) => {
  if (!rows?.length) return false
  const csv = buildAdjustedPricesCsv(rows)
  // BOM para o Excel abrir os acentos corretamente.
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `horizon-precos-ajustados-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 0)
  return true
}
