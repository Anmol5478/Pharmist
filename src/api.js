const API_BASE = import.meta.env.VITE_API_URL || '/api'

export async function api(path) {
  const res = await fetch(`${API_BASE}${path}`)
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.error || res.statusText || 'Request failed')
    err.status = res.status
    throw err
  }
  return data
}

export const PublicAPI = {
  list: (q) => api(`/pharmacies/public${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  bySlug: (slug) => api(`/pharmacies/public/${encodeURIComponent(slug)}`),
  byDomain: (host) => api(`/pharmacies/public/by-domain?host=${encodeURIComponent(host)}`),
}
