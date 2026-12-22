import Papa from 'papaparse'

// Faixa saudável em relação à média dos concorrentes (a mesma das cores do painel).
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

export const marketAverageOf = (row, competitors) => {
  const prices = competitors.map((c) => toNumber(row[c])).filter((p) => p !== null)
  if (prices.length === 0) return null
  return prices.reduce((a, b) => a + b, 0) / prices.length
}

// Preço ajustado: traz a diária para dentro da faixa saudável do mercado.
// Acima de +20% desce para o teto da faixa; abaixo de −15% sobe para o piso; dentro da faixa, mantém.
export const adjustRow = (row, competitors) => {
  const current = toNumber(row[MY_KEY])
  const marketAverage = marketAverageOf(row, competitors)
  const status = priceStatus(current, marketAverage)

  let adjusted = current
  if (status === 'high') adjusted = Math.floor(marketAverage * (1 + PRICE_BAND.high))
  if (status === 'low') adjusted = Math.ceil(marketAverage * (1 + PRICE_BAND.low))

  const changePct = current && adjusted !== null ? ((adjusted - current) / current) * 100 : null
  return { date: row[DATE_KEY], current, marketAverage, adjusted, changePct, status }
}

const STATUS_TEXT = {
  high: 'Acima do mercado: reduzir',
  low: 'Abaixo do mercado: aumentar',
  fair: 'Em linha com o mercado: manter',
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
      STATUS_TEXT[r.status] || 'Sem dados suficientes',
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
