<template>
  <div class="flex-1 flex flex-col bg-ivory text-ink">
    <!-- Hero Section -->
    <section class="px-4 sm:px-5 md:px-8 pt-6 md:pt-8 pb-16 md:pb-24">
      <div
        class="relative overflow-hidden max-w-content mx-auto rounded-hero text-white px-6 py-12 sm:px-10 md:px-16 md:py-20 bg-gradient-to-b from-navy-950 to-navy-900"
      >
        <div class="absolute inset-0 pointer-events-none" style="background: radial-gradient(1200px 500px at 80% -10%, rgba(200,161,90,.22), transparent 60%)" aria-hidden="true"></div>

        <!-- Ilustração: sol no horizonte -->
        <svg class="absolute -right-10 -bottom-5 hidden md:block pointer-events-none" width="520" height="220" viewBox="0 0 520 220" fill="none" aria-hidden="true">
          <circle cx="300" cy="220" r="150" stroke="rgba(200,161,90,.5)" stroke-width="1" />
          <circle cx="300" cy="220" r="110" stroke="rgba(200,161,90,.3)" stroke-width="1" />
          <circle cx="300" cy="220" r="70" fill="rgba(200,161,90,.18)" />
          <path d="M0 219h520" stroke="rgba(255,255,255,.25)" />
        </svg>

        <div class="relative">
          <p class="eyebrow text-gold-500">Precificação inteligente para hotéis, pousadas e Airbnb</p>
          <h1 class="mt-4 mb-5 max-w-[780px] text-[36px] md:text-[50px] lg:text-[56px] leading-[1.1] font-semibold tracking-[-0.02em]">
            Cobre a Diária Certa na sua Hospedagem <span class="text-gold-500">com IA</span>
          </h1>
          <p class="text-[#C9D2E0] text-[17px] leading-relaxed max-w-2xl">
            Seja um hotel, uma pousada ou um imóvel no Airbnb, o Horizon Revenue usa inteligência artificial para comparar suas diárias com as da concorrência — para você não deixar dinheiro na mesa nem perder reservas para o anúncio vizinho.
          </p>
          <div class="flex flex-col sm:flex-row gap-3 mt-8">
            <router-link to="/login?tab=register" class="btn-gold">
              Criar Conta Grátis <span aria-hidden="true">→</span>
            </router-link>
            <router-link to="/login" class="btn-ghost-dark">
              Já sou cliente (Acessar)
            </router-link>
          </div>

          <!-- Faixa de prova -->
          <dl class="mt-14 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 max-w-3xl">
            <div>
              <dt class="sr-only">Receita</dt>
              <dd class="text-[32px] leading-none font-semibold tabular-nums">+15%</dd>
              <dd class="mt-1.5 text-[13px] text-[#9FB0C8]">receita potencial por noite</dd>
            </div>
            <div>
              <dt class="sr-only">Tempo de análise</dt>
              <dd class="text-[32px] leading-none font-semibold tabular-nums">−80%</dd>
              <dd class="mt-1.5 text-[13px] text-[#9FB0C8]">tempo de análise</dd>
            </div>
            <div>
              <dt class="sr-only">Preço</dt>
              <dd class="text-[32px] leading-none font-semibold tabular-nums">R$ 49,90</dd>
              <dd class="mt-1.5 text-[13px] text-[#9FB0C8]">plano único / mês</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Vídeo de demonstração -->
    <section id="veja-como-funciona" class="px-5 md:px-8 pt-2 md:pt-4 pb-16 md:pb-24 scroll-mt-24" aria-labelledby="veja-como-funciona-titulo">
      <div class="max-w-content mx-auto">
        <div class="max-w-2xl mx-auto text-center mb-10 md:mb-12">
          <p class="eyebrow">Veja como funciona</p>
          <h2 id="veja-como-funciona-titulo" class="mt-3 text-[28px] md:text-[32px] font-semibold tracking-[-0.015em]">O Horizon em ação, em 40 segundos</h2>
          <p class="mt-3 text-[15px] text-ink-2 leading-relaxed">
            Indicadores do mercado, gráfico de posicionamento, tabela por data, uma pergunta para a Horizon AI e o download dos preços ajustados.
          </p>
        </div>

        <!--
          Largura fluida, sem saltos: min(100%, 960px, 512px + 20vw).
          Celular = largura total; 1024px ≈ 70%; 1280px = 60%; 1440px ≈ 56%; 1920px ≈ 47% (20–27% de margem de cada lado).
        -->
        <figure class="relative mx-auto" style="width: min(100%, 960px, calc(512px + 20vw))">
          <div class="absolute -inset-6 md:-inset-10 -z-0 rounded-[40px] pointer-events-none opacity-60 blur-2xl" style="background: radial-gradient(60% 60% at 50% 40%, rgba(200,161,90,.16), transparent 70%)" aria-hidden="true"></div>
          <div class="relative rounded-[18px] p-1 sm:p-1.5 bg-white border border-line shadow-[0_24px_60px_-28px_rgba(11,31,58,.35),0_2px_6px_rgba(11,31,58,.06)]">
            <video
              ref="demoVideo"
              class="block w-full h-auto aspect-[1920/1106] rounded-[14px] bg-navy-950"
              src="/videos/horizon-demo.mp4"
              poster="/videos/horizon-demo-poster.jpg"
              width="1920"
              height="1106"
              autoplay
              muted
              loop
              playsinline
              controls
              preload="metadata"
              aria-label="Demonstração do Horizon Revenue: painel, gráfico, tabela, pergunta à IA e download dos preços ajustados"
            >
              Seu navegador não reproduz vídeos. <a href="/videos/horizon-demo.mp4" class="underline">Baixe a demonstração</a>.
            </video>
          </div>
          <figcaption class="relative mt-3 text-center text-xs text-ink-3">Demonstração sem áudio.</figcaption>
        </figure>
      </div>
    </section>

    <!-- Como Ajudamos (Value Proposition) -->
    <section id="como-funciona" class="py-16 md:py-24 px-5 md:px-8 bg-white border-y border-line">
      <div class="max-w-content mx-auto">
        <div class="max-w-2xl mb-12">
          <p class="eyebrow">Como funciona</p>
          <h2 class="mt-3 text-[28px] md:text-[32px] font-semibold tracking-[-0.015em]">Como o Horizon Transforma sua Operação</h2>
          <p class="mt-3 text-[15px] text-ink-2 leading-relaxed">Precificar como as grandes redes, mesmo com um único imóvel — em 3 passos práticos.</p>
        </div>

        <ol class="grid md:grid-cols-3 gap-4">
          <li class="card p-6">
            <div class="flex items-center justify-between mb-6">
              <span class="text-gold-700 font-semibold tabular-nums text-sm">01</span>
              <UploadCloudIcon class="w-5 h-5 text-navy-700" aria-hidden="true" />
            </div>
            <h3 class="text-xl font-semibold mb-2">Centralize seus Dados</h3>
            <p class="text-ink-2 text-[15px] leading-relaxed">
              Importe uma planilha com as suas diárias e as dos concorrentes diretos — hotéis da região ou anúncios parecidos no Airbnb e Booking.
            </p>
          </li>

          <li class="card p-6">
            <div class="flex items-center justify-between mb-6">
              <span class="text-gold-700 font-semibold tabular-nums text-sm">02</span>
              <LineChartIcon class="w-5 h-5 text-navy-700" aria-hidden="true" />
            </div>
            <h3 class="text-xl font-semibold mb-2">Visualize o Cenário</h3>
            <p class="text-ink-2 text-[15px] leading-relaxed">
              Descubra na hora os dias em que sua hospedagem está cara demais (perdendo reservas) ou barata demais (perdendo receita) em relação ao mercado.
            </p>
          </li>

          <li class="card p-6">
            <div class="flex items-center justify-between mb-6">
              <span class="text-gold-700 font-semibold tabular-nums text-sm">03</span>
              <SparklesIcon class="w-5 h-5 text-navy-700" aria-hidden="true" />
            </div>
            <h3 class="text-xl font-semibold mb-2">Decida com IA</h3>
            <p class="text-ink-2 text-[15px] leading-relaxed">
              Receba recomendações de ajuste de diária do nosso assistente de IA, focado em equilibrar ocupação e preço para maximizar o seu faturamento.
            </p>
          </li>
        </ol>
      </div>
    </section>

    <!-- O que fazer após criar a conta -->
    <section class="py-16 md:py-24 px-5 md:px-8 bg-ivory">
      <div class="max-w-content mx-auto grid md:grid-cols-2 items-center gap-12">
        <div>
          <p class="eyebrow">Gráfico de posicionamento</p>
          <h2 class="mt-3 mb-5 text-[28px] md:text-[32px] font-semibold tracking-[-0.015em]">O que você fará após criar a conta?</h2>
          <p class="text-[15px] text-ink-2 mb-6 leading-relaxed">
            Assim que acessar a plataforma, você poderá utilizar imediatamente a <strong class="font-semibold text-ink">Geração de Gráfico de Posicionamento</strong> para analisar seu hotel, pousada ou imóvel de temporada.
          </p>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <TrendingUpIcon class="w-5 h-5 text-gold-700 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <strong class="block font-semibold">Visão Visual do Mercado</strong>
                <span class="text-ink-2 text-sm block">Veja de forma clara como suas diárias se comparam às dos hotéis e anúncios concorrentes.</span>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <LineChartIcon class="w-5 h-5 text-gold-700 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <strong class="block font-semibold">Análise de Posicionamento</strong>
                <span class="text-ink-2 text-sm block">Identifique rapidamente seu posicionamento de mercado e ajuste sua estratégia com base em dados visuais reais.</span>
              </div>
            </li>
          </ul>
        </div>

        <!-- Mockup do gráfico -->
        <div class="card p-6" aria-hidden="true">
          <div class="flex items-center justify-between mb-4 gap-4">
            <span class="text-base font-semibold">Minha hospedagem vs. mercado</span>
            <span class="flex gap-3 text-xs text-ink-2">
              <span class="flex items-center gap-1.5"><i class="inline-block w-3.5 h-1 rounded bg-gold-500"></i>Minha hospedagem</span>
              <span class="flex items-center gap-1.5"><i class="inline-block w-3.5 h-0.5 rounded bg-[#7C8DA6]"></i>Mercado</span>
            </span>
          </div>
          <svg viewBox="0 0 400 180" class="w-full h-auto">
            <g stroke="#EFEAE0"><path d="M0 30H400M0 80H400M0 130H400" /></g>
            <path d="M0 70 L50 64 L100 50 L150 36 L200 32 L250 56 L300 70 L350 54 L400 50 L400 110 L350 118 L300 132 L250 120 L200 92 L150 96 L100 110 L50 120 L0 122 Z" fill="#1F3A63" opacity=".08" />
            <path d="M0 80 L50 76 L100 62 L150 50 L200 46 L250 72 L300 90 L350 74 L400 70" fill="none" stroke="#7C8DA6" stroke-width="1.5" stroke-dasharray="4 4" />
            <path d="M0 110 L50 104 L100 92 L150 76 L200 72 L250 96 L300 114 L350 100 L400 94" fill="none" stroke="#5E7A8C" stroke-width="1.5" stroke-dasharray="4 4" />
            <path d="M0 124 L50 124 L100 118 L150 98 L200 98 L250 118 L300 144 L350 120 L400 112" fill="none" stroke="#C8A15A" stroke-width="3" stroke-linejoin="round" />
          </svg>
        </div>
      </div>
    </section>

    <!-- Agente de IA Section -->
    <section class="py-16 md:py-24 px-5 md:px-8 bg-white border-y border-line">
      <div class="max-w-content mx-auto grid md:grid-cols-2 items-center gap-12">
        <!-- Mockup do card da IA -->
        <div class="order-2 md:order-1 rounded-card p-6 bg-gradient-to-b from-navy-900 to-navy-800 text-white shadow-card" aria-hidden="true">
          <span class="pill-ai-dark">✦ Agente Horizon Revenue</span>
          <p class="mt-4 text-xl font-semibold leading-snug">Suba a diária do dia 15</p>
          <p class="mt-2 text-sm text-[#C9D2E0] leading-relaxed">
            “Sugiro aumentar a diária do dia 15 em 12%: é feriado prolongado e os concorrentes da região já estão cobrando mais.”
          </p>
          <div class="mt-5 p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-baseline justify-between">
            <span class="text-xs text-[#9FB0C8]">Dia 15 · ajuste sugerido</span>
            <span class="text-[22px] font-medium tabular-nums text-gold-500">+12%</span>
          </div>
        </div>

        <div class="order-1 md:order-2">
          <p class="eyebrow">Agente de IA</p>
          <h2 class="mt-3 mb-5 text-[28px] md:text-[32px] font-semibold tracking-[-0.015em]">Seu Próprio Agente IA de Precificação</h2>
          <p class="text-[15px] text-ink-2 mb-6 leading-relaxed">
            Elimine as dúvidas e os achismos. Nosso <strong class="font-semibold text-ink">Agente de Inteligência Artificial</strong> entende o seu gráfico de posicionamento e fornece estratégias de receita impecáveis.
          </p>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <SparklesIcon class="w-5 h-5 text-gold-700 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <strong class="block font-semibold">Sugestões Diretas de Tarifa</strong>
                <span class="text-ink-2 text-sm block">Saiba qual deveria ser a diária de cada data — no seu hotel ou no seu anúncio — para faturar mais.</span>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <CheckCircleIcon class="w-5 h-5 text-gold-700 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <strong class="block font-semibold">Decisões Rápidas e Seguras</strong>
                <span class="text-ink-2 text-sm block">Chegue ao melhor posicionamento de mercado de forma automática, sem perder horas pesquisando preços em sites de reserva.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ROI Section -->
    <section class="py-16 md:py-24 px-5 md:px-8 bg-ivory">
      <div class="max-w-content mx-auto">
        <div class="max-w-2xl mb-12">
          <p class="eyebrow">Resultados</p>
          <h2 class="mt-3 text-[28px] md:text-[32px] font-semibold tracking-[-0.015em]">O Retorno do seu Investimento (ROI)</h2>
          <p class="mt-3 text-[15px] text-ink-2 leading-relaxed">
            Hotéis, pousadas e anfitriões que adotam precificação dinâmica guiada por dados costumam ver resultados já nos primeiros 30 dias.
          </p>
        </div>

        <div class="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <dl class="grid sm:grid-cols-3 gap-4">
            <div class="card p-6">
              <dt class="sr-only">Receita</dt>
              <dd class="text-[36px] leading-none font-semibold tabular-nums text-navy-900">+15%</dd>
              <dd class="mt-3 font-semibold text-sm">Até 15% mais receita por noite</dd>
              <dd class="mt-1 text-sm text-ink-2">Ajustando as diárias antes de feriados, eventos e alta temporada.</dd>
            </div>
            <div class="card p-6">
              <dt class="sr-only">Tempo de análise</dt>
              <dd class="text-[36px] leading-none font-semibold tabular-nums text-navy-900">−80%</dd>
              <dd class="mt-3 font-semibold text-sm">Redução de 80% do tempo de análise</dd>
              <dd class="mt-1 text-sm text-ink-2">O que levava horas em planilhas agora é processado em segundos pela IA.</dd>
            </div>
            <div class="card p-6">
              <dt class="sr-only">Ocupação</dt>
              <dd class="text-[36px] leading-none font-semibold text-navy-900"><CheckCircleIcon class="w-9 h-9 text-gold-700" aria-hidden="true" /></dd>
              <dd class="mt-3 font-semibold text-sm">Recuperação de Ocupação</dd>
              <dd class="mt-1 text-sm text-ink-2">Identifique diárias fora da realidade do mercado e preencha as noites vazias da baixa temporada.</dd>
            </div>
          </dl>

          <!-- Plano -->
          <div class="bg-white rounded-card border-2 border-gold-500 shadow-card p-8 md:p-10 flex flex-col items-center text-center">
            <span class="pill-ai mb-6">Plano Único Profissional</span>
            <div class="mb-4">
              <span class="text-[40px] font-semibold tabular-nums tracking-[-0.02em]">R$ 49,90</span>
              <span class="text-ink-2"> / mês</span>
            </div>
            <p class="text-ink-2 text-[15px] leading-relaxed mb-8">Acesso total à plataforma, análise inteligente de dados via IA e Monitoramento de Concorrentes ilimitado.</p>
            <router-link to="/login?tab=register" class="btn-primary w-full h-12">
              <CreditCardIcon class="w-4 h-4" aria-hidden="true" />
              <span>Criar Conta e Assinar</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { UploadCloud as UploadCloudIcon, LineChart as LineChartIcon, Sparkles as SparklesIcon, CheckCircle as CheckCircleIcon, TrendingUp as TrendingUpIcon, CreditCard as CreditCardIcon } from 'lucide-vue-next'

// Quem pediu menos movimento no sistema não recebe o vídeo tocando sozinho (os controles continuam).
const demoVideo = ref(null)
onMounted(() => {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) demoVideo.value?.pause()
})
</script>
