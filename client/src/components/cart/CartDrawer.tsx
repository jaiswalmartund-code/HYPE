import React from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, X, Minus, Plus, ChevronRight, ShieldCheck } from 'lucide-react'
import { CartLine, Page, Product } from '../../types'
import { formatINR } from '../../utils/formatters'

interface CartDrawerProps {
  lines: CartLine[]
  close: () => void
  add: (product: Product) => void
  remove: (lineIdOrName: string) => void
  updateQty: (lineIdOrName: string, qty: number) => void
  go: (p: Page) => void
  onCheckout: () => void
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  lines,
  close,
  add,
  remove,
  updateQty,
  go,
  onCheckout
}) => {
  const subtotal = lines.reduce((sum, line) => sum + (line.product?.price || 0) * line.quantity, 0)

  return (
    <motion.div
      className="drawer-wrap"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="drawer-scrim" onClick={close} />
      <motion.aside
        className="cart-drawer"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
      >
        <header>
          <div>
            <p className="eyebrow">YOUR EDIT</p>
            <h2>Shopping bag ({lines.reduce((acc, line) => acc + line.quantity, 0)})</h2>
          </div>
          <button onClick={close}>
            <X />
          </button>
        </header>

        {!lines.length ? (
          <div className="empty-cart">
            <ShoppingBag size={28} />
            <h3>Your bag is waiting.</h3>
            <p>Add a piece you’ll use and love.</p>
            <button
              className="button dark"
              onClick={() => {
                close()
                go('shop')
              }}
            >
              Keep browsing
            </button>
          </div>
        ) : (
          <>
            <div className="cart-lines">
              {lines.map((line) => (
                <article key={line._id || line.productName}>
                  <img src={line.product?.image} alt={line.productName} />
                  <div>
                    <small>{line.product?.brand || 'HYPE'}</small>
                    <b>{line.productName}</b>
                    <span>{formatINR((line.product?.price || 0) * line.quantity)}</span>
                    <div className="cart-qty">
                      <button onClick={() => updateQty(line._id || line.productName, line.quantity - 1)}>
                        <Minus size={13} />
                      </button>
                      {line.quantity}
                      <button onClick={() => add(line.product)}>
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                  <button onClick={() => remove(line._id || line.productName)}>
                    <X size={15} />
                  </button>
                </article>
              ))}
            </div>

            <footer>
              <p>
                <span>Subtotal (INR)</span>
                <b style={{ color: '#dceb9c', fontSize: '18px' }}>{formatINR(subtotal)}</b>
              </p>
              <button
                className="button dark full"
                onClick={() => {
                  close()
                  onCheckout()
                }}
              >
                Proceed to Payment Gateway <ShieldCheck size={16} />
              </button>
            </footer>
          </>
        )}
      </motion.aside>
    </motion.div>
  )
}
