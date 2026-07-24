import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { Product, Page } from '../../types'

interface SearchModalProps {
  products: Product[]
  close: () => void
  go: (p: Page) => void
  onSelectProduct: (product: Product) => void
}

export const SearchModal: React.FC<SearchModalProps> = ({ products, close, go, onSelectProduct }) => {
  const [query, setQuery] = useState('')
  const money = (val: number) => `$${val.toFixed(2)}`

  const results = query
    ? products.filter((product) =>
        `${product.name} ${product.brand} ${product.tag}`.toLowerCase().includes(query.toLowerCase())
      )
    : products.slice(0, 4)

  return (
    <motion.div
      className="search-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={close}
    >
      <motion.div
        className="search-modal"
        initial={{ y: -16 }}
        animate={{ y: 0 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="search-input">
          <Search size={20} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, brands, or collections..."
          />
          <button onClick={close}>
            <X size={18} />
          </button>
        </div>

        <div className="suggestions">
          <p>{query ? `SEARCH RESULTS (${results.length})` : 'FEATURED PRODUCTS'}</p>
          {results.map((product) => (
            <button
              key={product._id || product.name}
              onClick={() => {
                onSelectProduct(product)
                go('product')
                close()
              }}
            >
              <img src={product.image} alt={product.name} />
              <div>
                <small>{product.brand}</small>
                <b>{product.name}</b>
              </div>
              <span>{money(product.price)}</span>
            </button>
          ))}
          {results.length === 0 && (
            <p style={{ padding: '16px', color: '#888' }}>No products match your search.</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
