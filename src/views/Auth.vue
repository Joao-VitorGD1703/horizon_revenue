<template>
  <div class="flex-1 flex items-stretch justify-center bg-ivory px-0 lg:px-8 lg:py-10">
    <div class="w-full max-w-content grid lg:grid-cols-[1.1fr_1fr] lg:rounded-hero overflow-hidden lg:border lg:border-line lg:shadow-card">

      <!-- Coluna esquerda: Conteúdo editorial -->
      <div class="hidden lg:flex flex-col justify-between gap-10 bg-gradient-to-br from-navy-950 to-navy-800 text-white p-14">
        <div class="flex items-center gap-2.5" aria-label="Horizon Revenue">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <rect width="28" height="28" rx="8" fill="#13294B" />
            <path d="M6 18h16" stroke="#C8A15A" stroke-width="1.6" stroke-linecap="round" />
            <path d="M9 18a5 5 0 0 1 10 0" fill="none" stroke="#fff" stroke-width="1.6" />
          </svg>
          <span class="text-[19px] font-semibold">Horizon <span class="font-medium text-gold-500">Revenue</span></span>
        </div>

        <div class="space-y-8">
          <p class="text-2xl leading-[1.35] font-normal tracking-[-0.01em]">
            “Inteligência de mercado com a <span class="text-gold-500">discrição</span> de um bom concierge.”
          </p>

          <!-- Benefícios -->
          <ul class="space-y-4">
          <li class="flex items-start gap-3">
            <span class="w-6 h-6 rounded-md bg-gold-500/15 text-gold-500 grid place-items-center shrink-0 mt-0.5"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg></span>
            <div>
              <strong class="block text-white text-sm font-semibold">Análise visual de concorrentes</strong>
              <span class="text-[#9FB0C8] text-[13px] leading-relaxed">Importe sua planilha CSV e veja instantaneamente um gráfico comparativo entre sua tarifa e até N concorrentes.</span>
            </div>
          </li>
          <li class="flex items-start gap-3">
            <span class="w-6 h-6 rounded-md bg-gold-500/15 text-gold-500 grid place-items-center shrink-0 mt-0.5"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg></span>
            <div>
              <strong class="block text-white text-sm font-semibold">IA treinada para hotelaria</strong>
              <span class="text-[#9FB0C8] text-[13px] leading-relaxed">Nosso assistente de IA entende RevPAR, sazonalidade e elasticidade de preço — e aplica esses conceitos diretamente na sua análise.</span>
            </div>
          </li>
          <li class="flex items-start gap-3">
            <span class="w-6 h-6 rounded-md bg-gold-500/15 text-gold-500 grid place-items-center shrink-0 mt-0.5"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg></span>
            <div>
              <strong class="block text-white text-sm font-semibold">Decisões em segundos, não horas</strong>
              <span class="text-[#9FB0C8] text-[13px] leading-relaxed">O que levava horas de análise manual em planilhas agora é processado automaticamente para você agir rápido.</span>
            </div>
          </li>
          </ul>
        </div>

        <!-- Estatística de impacto -->
        <div class="border-t border-white/10 pt-6">
          <div class="text-[44px] leading-none font-semibold text-gold-500 tabular-nums">+15%</div>
          <p class="mt-2 text-[13px] text-[#9FB0C8] max-w-[340px]">de aumento médio no RevPAR em hotéis que adotaram precificação dinâmica guiada por IA nos primeiros 30 dias de uso.</p>
        </div>
      </div>

      <!-- Coluna direita: Formulário -->
      <div class="bg-white p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
        <div class="w-full max-w-md mx-auto">
          <h1 class="text-[30px] font-semibold tracking-[-0.015em] text-ink">{{ isLogin ? 'Bem-vindo de volta' : 'Crie sua conta' }}</h1>
          <p class="text-ink-2 mt-1.5 mb-7">{{ isLogin ? 'Acesse o painel do seu hotel.' : 'Comece a comparar suas tarifas com o mercado.' }}</p>

          <!-- Tabs -->
          <div class="grid grid-cols-2 bg-sand p-1 rounded-btn mb-6" role="tablist" aria-label="Tipo de acesso">
            <button
              type="button"
              role="tab"
              :aria-selected="isLogin"
              @click="isLogin = true"
              :class="isLogin ? 'bg-white text-ink shadow-card' : 'text-ink-2 hover:text-ink'"
              class="py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Entrar
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="!isLogin"
              @click="isLogin = false"
              :class="!isLogin ? 'bg-white text-ink shadow-card' : 'text-ink-2 hover:text-ink'"
              class="py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Criar Conta
            </button>
          </div>

          <!-- Messages -->
          <div v-if="error" role="alert" class="mb-4 bg-status-high-bg text-status-high rounded-btn px-3 py-2 text-sm">
            {{ error }}
          </div>
          <div v-if="success" role="status" class="mb-4 bg-status-fair-bg text-status-fair rounded-btn px-3 py-2 text-sm">
            {{ success }}
          </div>

          <!-- Formulário de Login -->
          <form v-if="isLogin" @submit.prevent="handleLogin" class="space-y-4">
            <div>
              <label for="login-email" class="field-label">E-mail</label>
              <input id="login-email" v-model="formLogin.email" type="email" autocomplete="email" class="input" required>
            </div>
          <div>
            <label for="login-password" class="field-label">Senha</label>
            <div class="relative">
              <input id="login-password" v-model="formLogin.password" :type="showLoginPassword ? 'text' : 'password'" class="input pr-11" required>
              <button type="button" @click="showLoginPassword = !showLoginPassword" class="absolute inset-y-0 right-0 w-11 flex items-center justify-center text-ink-3 hover:text-ink rounded-btn" :aria-label="showLoginPassword ? 'Ocultar senha' : 'Mostrar senha'">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" v-if="!showLoginPassword" class="w-5 h-5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" v-else class="w-5 h-5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>
              </button>
            </div>
          </div>
            <button type="submit" :disabled="loading" class="btn-primary w-full h-[46px] mt-6">
              {{ loading ? 'Entrando...' : 'Acessar Dashboard' }}
            </button>
          </form>

          <!-- Formulário de Cadastro -->
          <form v-else @submit.prevent="handleRegister" class="space-y-4">
            <div>
              <label for="reg-name" class="field-label">Nome Completo</label>
              <input id="reg-name" v-model="formRegister.name" type="text" autocomplete="name" class="input" required>
            </div>
            <div>
              <label for="reg-hotel" class="field-label">Nome do Hotel/Propriedade</label>
              <input id="reg-hotel" v-model="formRegister.hotel_name" type="text" autocomplete="organization" class="input">
            </div>
            <div>
              <label for="reg-email" class="field-label">E-mail</label>
              <input id="reg-email" v-model="formRegister.email" type="email" autocomplete="email" class="input" required>
            </div>
          <div>
            <label for="reg-password" class="field-label">Senha</label>
            <div class="relative">
              <input id="reg-password" v-model="formRegister.password" :type="showRegisterPassword ? 'text' : 'password'" class="input pr-11" required minlength="6">
              <button type="button" @click="showRegisterPassword = !showRegisterPassword" class="absolute inset-y-0 right-0 w-11 flex items-center justify-center text-ink-3 hover:text-ink rounded-btn" :aria-label="showRegisterPassword ? 'Ocultar senha' : 'Mostrar senha'">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" v-if="!showRegisterPassword" class="w-5 h-5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" v-else class="w-5 h-5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>
              </button>
            </div>
          </div>
          <div>
            <label for="reg-password-confirm" class="field-label">Confirmar Senha</label>
            <div class="relative">
              <input id="reg-password-confirm" v-model="formRegister.password_confirm" :type="showRegisterConfirmPassword ? 'text' : 'password'" class="input pr-11" required minlength="6">
              <button type="button" @click="showRegisterConfirmPassword = !showRegisterConfirmPassword" class="absolute inset-y-0 right-0 w-11 flex items-center justify-center text-ink-3 hover:text-ink rounded-btn" :aria-label="showRegisterConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" v-if="!showRegisterConfirmPassword" class="w-5 h-5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" v-else class="w-5 h-5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>
              </button>
            </div>
          </div>
            <button type="submit" :disabled="loading" class="btn-primary w-full h-[46px] mt-6">
              {{ loading ? 'Criando Conta...' : 'Criar Conta' }}
            </button>
          </form>

          <p class="text-center text-xs text-ink-3 mt-4">Dados criptografados · LGPD</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { supabase } from '@/lib/supabaseClient'

const router = useRouter()
const route = useRoute()

// Se a URL pedir ?tab=register (ex: Vindo da Landing Page), abre direto a aba de cadastro
const isLogin = ref(route.query.tab !== 'register')
const loading = ref(false)
const error = ref('')
const success = ref('')

const showLoginPassword = ref(false)
const showRegisterPassword = ref(false)
const showRegisterConfirmPassword = ref(false)

const formLogin = ref({
  email: '',
  password: ''
})

const formRegister = ref({
  name: '',
  hotel_name: '',
  email: '',
  password: '',
  password_confirm: ''
})

const handleLogin = async () => {
  loading.value = true
  error.value = ''
  success.value = ''
  
  try {
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: formLogin.value.email,
      password: formLogin.value.password,
    })

    if (authError) throw authError
    
    // Login com sucesso
    router.push('/dashboard')
  } catch (err) {
    if (err.message.includes('Invalid login credentials')) {
      error.value = 'Email ou senha inválidos.'
    } else {
      error.value = err.message || 'Erro ao fazer login.'
    }
  } finally {
    loading.value = false
  }
}

const handleRegister = async () => {
  loading.value = true
  error.value = ''
  success.value = ''
  
  try {
    if (formRegister.value.password !== formRegister.value.password_confirm) {
      error.value = 'As senhas não coincidem.'
      loading.value = false
      return
    }

    // 1. Cria usuário na Autenticação Nativa do Supabase
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formRegister.value.email,
      password: formRegister.value.password,
    })

    if (authError) throw authError

    // 2. Insere os dados extras na tabela customizada 'users' do banco 
    // Mapeando a estrutura SQL fornecida (name, hotel_name, password_hash)
    if (authData.user) {
      const { error: dbError } = await supabase
        .from('users')
        .insert([{
          id: authData.user.id, // Vincula o UUID nativo do Auth com o do Public.users
          email: formRegister.value.email,
          name: formRegister.value.name,
          hotel_name: formRegister.value.hotel_name,
          password_hash: 'HASHED_BY_SUPABASE_AUTH', // Não devemos guardar senhas em texto puro na tabela publica, o Supabase já lida com isso.
          subscription_status: 'trial'
        }])

      if (dbError) {
        console.error("Erro ao inserir em public.users:", dbError)
      }
    }
    
    // O usuário criou a conta (estará como 'trial' na tabela).
    // Agora vai direto pro Dashboard provar o valor (Freemium)
    success.value = 'Conta criada com sucesso! Redirecionando...'
    setTimeout(() => {
      router.push('/dashboard')
    }, 1500)
    
  } catch (err) {
    if (err.message.includes('User already registered')) {
      error.value = 'Este email já está cadastrado.'
    } else {
      error.value = err.message || 'Erro ao criar a conta.'
    }
  } finally {
    loading.value = false
  }
}


</script>
