import { supabase } from '@/lib/supabaseClient'
import router from '@/router'

export const backendUrl = import.meta.env.VITE_STRIPE_BACKEND_URL || 'http://localhost:3000'

// Erro lançado quando não há sessão válida. Quem chama não deve mostrar
// mensagem de erro: o usuário já foi levado para /login.
export class AuthRequiredError extends Error {
  constructor(message = 'Sessão expirada. Faça login novamente.') {
    super(message)
    this.name = 'AuthRequiredError'
  }
}

const goToLogin = () => {
  if (router.currentRoute.value.path !== '/login') {
    return router.push('/login')
  }
}

/**
 * POST autenticado para o server do Horizon.
 * Envia "Authorization: Bearer <access_token>" da sessão do Supabase.
 * Sem sessão (ou se o server responder 401), redireciona para /login e lança AuthRequiredError.
 * @param {string} path  ex.: '/api/gemini/generate'
 * @param {object} [body] objeto serializado como JSON
 * @returns {Promise<Response>}
 */
export async function authPost(path, body = {}) {
  const { data, error } = await supabase.auth.getSession()
  const token = data?.session?.access_token

  if (error || !token) {
    await goToLogin()
    throw new AuthRequiredError()
  }

  const response = await fetch(`${backendUrl}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  })

  if (response.status === 401) {
    await goToLogin()
    throw new AuthRequiredError()
  }

  return response
}
