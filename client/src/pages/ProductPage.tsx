import React, { useState } from 'react'
import { ArrowLeft, Star, Minus, Plus, Package, ShieldCheck, Zap } from 'lucide-react'
import { Product } from '../types'
import { formatINR } from '../utils/formatters'

interface ProductPageProps {
  product: Product
  add: (product: Product, quantity?: number) => void
  message: (msg: string) => void
  onBuyNow?: (product: Product, quantity?: number) => void
}

export const ProductPage: React.FC<ProductPageProps> = ({ product, add, message, onBuyNow }) => {
  const [qty, setQty] = useState(1)
  const [selectedColor, setSelectedColor] = useState('Warm Oat')

  return (
    <main className="product-page">
      <button className="back-link" onClick={() => history.back()}>
        <ArrowLeft size={16} /> Back to shopping
      </button>

      <section className="product-layout">
        <div className="gallery">
          <img className="main-image" src={product.image} alt={product.name} />
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=70"
            alt="Detail view 1"
          />
          <img
            src="https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1000&q=70"
            alt="Detail view 2"
          />
        </div>

        <aside className="purchase">
          <p className="eyebrow">{product.brand}</p>
          <h1>{product.name}</h1>
          <div className="rating">
            <Star size={15} fill="currentColor" /> {product.rating}{' '}
            <u onClick={() => message('48 Verified customer reviews')}>48 reviews</u>
          </div>

          <h2>{formatINR(product.price)}</h2>
          <p className="klarna">or 3 interest-free EMIs of {formatINR(Math.round(product.price / 3))} with HYPE Pay</p>
          <hr />

          <label>
            Colour — <b>{selectedColor}</b>
          </label>
          <div className="swatches">
            <button
              className={`swatch ${selectedColor === 'Warm Oat' ? 'active' : ''}`}
              onClick={() => setSelectedColor('Warm Oat')}
            />
            <button
              className={`swatch dark ${selectedColor === 'Charcoal' ? 'active' : ''}`}
              onClick={() => setSelectedColor('Charcoal')}
            />
            <button
              className={`swatch tan ${selectedColor === 'Terracotta' ? 'active' : ''}`}
              onClick={() => setSelectedColor('Terracotta')}
            />
          </div>

          <label>Quantity</label>
          <div className="quantity">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>
              <Minus size={15} />
            </button>
            <b>{qty}</b>
            <button onClick={() => setQty(qty + 1)}>
              <Plus size={15} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
            <button
              className="button dark full"
              onClick={() => {
                add(product, qty)
                message(`Added ${qty} × ${product.name} (${selectedColor}) to bag`)
              }}
            >
              Add to bag — {formatINR(product.price * qty)}
            </button>

            <button
              className="button cream full"
              onClick={() => {
                add(product, qty)
                message('Proceeding to instant checkout...')
                if (onBuyNow) {
                  onBuyNow(product, qty)
                }
              }}
            >
              <Zap size={16} style={{ marginRight: '6px' }} /> Buy Now (Instant Checkout)
            </button>
          </div>

          <div className="delivery">
            <Package size={19} />
            <div>
              <b>In stock · Ready to ship</b>
              <span>Complimentary express delivery in 3–5 business days</span>
            </div>
          </div>
        </aside>
      </section>
    </main>
  )
}
