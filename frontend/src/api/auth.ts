const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3333'

export type SignupData = {
  fullName: string | null
  email: string
  password: string
  passwordConfirmation: string
}

export type SignupUser = {
  id: number
  fullName: string | null
  email: string
  initials: string
}

export type ApiFieldError = {
  field: string
  rule: string
  message: string
  meta?: Record<string, unknown>
}

export type SignupResult =
  | { ok: true; user: SignupUser; token: string }
  | { ok: false; kind: 'validation'; errors: ApiFieldError[] }
  | { ok: false; kind: 'network' | 'server' }

/**
 * POST /api/v1/auth/signup (backend/app/controllers/new_account_controller.ts)
 */
export async function signup(data: SignupData): Promise<SignupResult> {
  let response: Response
  try {
    response = await fetch(`${API_URL}/api/v1/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    })
  } catch {
    return { ok: false, kind: 'network' }
  }

  const body = await response.json().catch(() => null)

  if (response.status === 422 && body && Array.isArray(body.errors)) {
    return { ok: false, kind: 'validation', errors: body.errors }
  }

  if (!response.ok || !body) {
    return { ok: false, kind: 'server' }
  }

  // serialize() puede envolver la respuesta en { data: ... }
  const payload = body.data ?? body
  return { ok: true, user: payload.user, token: payload.token }
}
