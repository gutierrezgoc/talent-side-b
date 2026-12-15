function ProductCard({ product, onAddToCart }) {
  const available = product.stock > 0

  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.imageUrl}
          alt={product.format}
        />

        <span className="format-badge">
          {product.format}
        </span>
      </div>

      <div className="product-info">
        <span className="product-genre">{product.genre}</span>

        <h3>{product.title}</h3>

        <p className="product-artist">{product.artist}</p>

        <p className="product-price">
          {product.price.toFixed(2)} €
        </p>

        <p className={available ? 'in-stock' : 'out-of-stock'}>
          {available ? `${product.stock} disponibles` : 'Agotado'}
        </p>

        <button
          onClick={() => onAddToCart(product)}
          disabled={!available}
        >
          {available ? 'Añadir al carrito' : 'Sin stock'}
        </button>
      </div>
    </article>
  )
}

export default ProductCard