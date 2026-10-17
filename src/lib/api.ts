import { IS_PREVIEW } from './env'

// The website calls its own /api/... address; next.config.ts forwards it to the Express backend
// (BACKEND_URL). Same address = no cross-site trouble, and the staff login cookie just works.
type ApiOptions = { method?: string; body?: unknown }

export class ApiError extends Error {
  status?: number
}

// Small wrapper around fetch for the Najdah API: sends JSON, throws readable errors.
export async function api<T = Record<string, unknown>>(path: string, { method = 'GET', body }: ApiOptions = {}): Promise<T> {
  // The review copy has no backend behind it, so say so plainly instead of failing
  if (IS_PREVIEW) {
    throw new ApiError('This is a preview of the new website, so forms are switched off for now.')
  }
  let res: Response
  try {
    res = await fetch(`/api${path}`, {
      method,
      credentials: 'include',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Could not connect. Please check your internet and try again.')
  }
  const data = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) {
    const err = new ApiError(data.error || 'Something went wrong, please try again')
    err.status = res.status
    throw err
  }
  return data
}
