<template>
  <footer class="bg-navy-950 text-[#9FB0C8] pt-12 pb-8 mt-auto">
    <div class="max-w-content mx-auto px-5 md:px-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
      <!-- Marca -->
      <div>
        <div class="flex items-center gap-2.5" aria-label="Horizon Revenue">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <rect width="28" height="28" rx="8" fill="#13294B" />
            <path d="M6 18h16" stroke="#C8A15A" stroke-width="1.6" stroke-linecap="round" />
            <path d="M9 18a5 5 0 0 1 10 0" fill="none" stroke="#fff" stroke-width="1.6" />
          </svg>
          <span class="text-[19px] font-semibold text-white tracking-[-0.01em]">Horizon <span class="font-medium text-gold-500">Revenue</span></span>
        </div>
        <p class="mt-3 text-sm leading-relaxed max-w-[300px]">Precificação com IA para hotéis, pousadas e anfitriões de Airbnb.</p>
      </div>

      <!-- Produto -->
      <div>
        <h2 class="eyebrow text-white mb-3">Produto</h2>
        <ul class="space-y-2 text-sm">
          <li><router-link to="/" class="hover:text-white transition-colors rounded focus-visible:ring-gold-500/40">Início</router-link></li>
          <li><router-link to="/dashboard" class="hover:text-white transition-colors rounded focus-visible:ring-gold-500/40">Painel</router-link></li>
          <li><router-link to="/docs" class="hover:text-white transition-colors rounded focus-visible:ring-gold-500/40">Documentação</router-link></li>
        </ul>
      </div>

      <!-- Conta -->
      <div>
        <h2 class="eyebrow text-white mb-3">Conta</h2>
        <ul class="space-y-2 text-sm">
          <li><router-link to="/login" class="hover:text-white transition-colors rounded focus-visible:ring-gold-500/40">Entrar</router-link></li>
          <li><router-link to="/settings" class="hover:text-white transition-colors rounded focus-visible:ring-gold-500/40">Configurações</router-link></li>
        </ul>
      </div>

      <!-- Contato -->
      <div>
        <h2 class="eyebrow text-white mb-3">Contato</h2>
        <a href="mailto:techflowdigitallmtd@gmail.com" class="text-sm hover:text-white transition-colors break-all rounded focus-visible:ring-gold-500/40">
          techflowdigitallmtd@gmail.com
        </a>
      </div>

      <!-- Linha inferior -->
      <div class="sm:col-span-2 lg:col-span-4 border-t border-white/10 pt-5 flex flex-col sm:flex-row gap-2 justify-between text-xs">
        <p>© {{ new Date().getFullYear() }} Horizon Revenue. Todos os direitos reservados.</p>
        <p>Feito para a hospedagem brasileira</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Footer component
</script>
