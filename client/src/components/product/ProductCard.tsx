import React from 'react'
import { Heart, Plus, Star } from 'lucide-react'
import { Product, Page } from '../../types'
import { formatINR } from '../../utils/formatters'

interface ProductCardProps {
  product: Product
  go: (page: Page) => void
  onSelectProduct?: (product: Product) => void
  add: (p: Product) => void
  message: (m: string) => void
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, go, onSelectProduct, add, message }) => {
  return (
    <article className="product-card">
      <div
        className="product-image"
        onClick={() => {
          if (onSelectProduct) onSelectProduct(product)
          go('product')
        }}
      >
        <img
          src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85'}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85'
          }}
        />
        <span>{product.tag}</span>
        <button
          className="save"
          onClick={(e) => {
            e.stopPropagation()
            message(`${product.name} saved to wishlist`)
          }}
        >
          <Heart size={17} />
        </button>
        <button
          className="quick-add"
          onClick={(e) => {
            e.stopPropagation()
            add(product)
          }}
        >
          Quick add <Plus size={15} />
        </button>
      </div>

      <div className="product-info">
        <small>{product.brand}</small>
        <h3
          onClick={() => {
            if (onSelectProduct) onSelectProduct(product)
            go('product')
          }}
          style={{ cursor: 'pointer' }}
        >
          {product.name}
        </h3>
        <div>
          <b>{formatINR(product.price)}</b>
          <span>
            <Star size={13} fill="currentColor" /> {product.rating}
          </span>
        </div>
      </div>
    </article>
  )
}
