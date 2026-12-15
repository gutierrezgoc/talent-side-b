function Cart({ items, config, onUpdateQuantity, onRemove, onCheckout, submitting }) {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const shippingCost =
    items.length === 0 || subtotal >= config.freeShippingThreshold
      ? 0
      : config.shippingCost

  const total = subtotal + shippingCost

  return (
    <aside className="cart">
      <h2>Tu carrito</h2>

      {items.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <div className="cart-items">
            {items.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.imageUrl} alt={item.format} />

                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <p>{item.artist}</p>
                  <p>{item.price.toFixed(2)} €</p>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1 || submitting}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.stock || submitting}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => onRemove(item.id)}
                    disabled={submitting}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <p>Subtotal: {subtotal.toFixed(2)} €</p>

            <p>
              Envío: {
                shippingCost === 0
                  ? 'Gratis'
                  : `${shippingCost.toFixed(2)} €`
              }
            </p>

            <p className="cart-total">
              Total: {total.toFixed(2)} €
            </p>

            <button
              className="checkout-button"
              onClick={onCheckout}
              disabled={submitting}
            >
              {submitting ? 'Procesando...' : 'Realizar pedido'}
            </button>
          </div>
        </>
      )}

      <p className="shipping-info">
        Envío gratuito a partir de {config.freeShippingThreshold} €.
      </p>
    </aside>
  )
}

export default Cart