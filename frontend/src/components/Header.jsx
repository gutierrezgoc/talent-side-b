function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="brand">
        <h1>SIDE B</h1>
        <p>Records & Music Store</p>
      </div>

      <div className="cart-indicator">
        🛒 Carrito ({cartCount})
      </div>
    </header>
  )
}

export default Header