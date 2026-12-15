import { useState } from 'react'
import ProductCard from './ProductCard'

function Catalog({ products, onAddToCart }) {
  const [format, setFormat] = useState('ALL')
  const [genre, setGenre] = useState('ALL')

  const genres = [...new Set(products.map(product => product.genre))]

  const filteredProducts = products.filter(product =>
    (format === 'ALL' || product.format === format) &&
    (genre === 'ALL' || product.genre === genre)
  )

  return (
    <section className="catalog">
      <h2>Explora nuestra colección</h2>

      <div className="filters">
        <label>
          Formato

          <select
            value={format}
            onChange={event => setFormat(event.target.value)}
          >
            <option value="ALL">Todos</option>
            <option value="CD">CD</option>
            <option value="VINYL">Vinilo</option>
          </select>
        </label>

        <label>
          Género

          <select
            value={genre}
            onChange={event => setGenre(event.target.value)}
          >
            <option value="ALL">Todos</option>

            {genres.map(genre => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p>{filteredProducts.length} discos encontrados</p>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  )
}

export default Catalog