import { useEffect, useState } from 'react'

import Header from './components/Header'
import Catalog from './components/Catalog'
import Cart from './components/Cart'

import { getProducts, getConfig, createOrder } from './api'

import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [config, setConfig] = useState(null)

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Cargar catálogo y configuración
  useEffect(() => {
    async function initialize() {
      try {
        const [productsData, configData] = await Promise.all([
          getProducts(),
          getConfig(),
        ])

        setProducts(productsData)
        setConfig(configData)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    initialize()
  }, [])

  // Añadir producto al carrito
  function addToCart(product) {
    if (submitting || product.stock <= 0) return

    setError('')
    setSuccess('')

    setCart(currentCart => {
      const existing = currentCart.find(item => item.id === product.id)

      if (existing) {
        if (existing.quantity >= product.stock) {
          return currentCart
        }

        return currentCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...currentCart, { ...product, quantity: 1 }]
    })
  }

  // Modificar cantidad
  function updateQuantity(productId, quantity) {
    if (submitting) return

    setCart(currentCart =>
      currentCart.map(item => {
        if (item.id === productId) {
          return {
            ...item,
            quantity: Math.max(1, Math.min(quantity, item.stock)),
          }
        }

        return item
      })
    )
  }

  // Eliminar producto del carrito
  function removeFromCart(productId) {
    if (submitting) return

    setCart(currentCart =>
      currentCart.filter(item => item.id !== productId)
    )
  }

  // Realizar pedido
  async function checkout() {
    if (cart.length === 0 || submitting) return

    setError('')
    setSuccess('')
    setSubmitting(true)

    try {
      const items = cart.map(item => ({
        productId: item.id,
        quantity: item.quantity,
      }))

      const order = await createOrder(items)

      setCart([])
      setSuccess(
        `Pedido #${order.id} realizado correctamente. Total: ${Number(order.total).toFixed(2)} €`
      )

      try {
        const updatedProducts = await getProducts()
        setProducts(updatedProducts)
      } catch {
        setError(
          'El pedido se ha realizado, pero no se ha podido actualizar el catálogo. Recarga la página.'
        )
      }
    } catch (error) {
      setError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <div className="app">
      <Header cartCount={cartCount} />

      <main className="store-layout">
        {error && (
          <div className="message error-message" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="message success-message" role="status">
            {success}
          </div>
        )}

        {loading ? (
          <p>Cargando catálogo...</p>
        ) : (
          config && (
            <>
              <Catalog
                products={products}
                onAddToCart={addToCart}
              />

              <Cart
                items={cart}
                config={config}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
                onCheckout={checkout}
                submitting={submitting}
              />
            </>
          )
        )}
      </main>
    </div>
  )
}

export default App