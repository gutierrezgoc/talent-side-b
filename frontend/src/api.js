const API_URL = '/api'

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, options)

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || 'Error de comunicación con el servidor')
  }

  return response.json()
}

export function getProducts() {
  return request('/products')
}

export function getConfig() {
  return request('/config')
}

export function createOrder(items) {
  return request('/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ items }),
  })
}