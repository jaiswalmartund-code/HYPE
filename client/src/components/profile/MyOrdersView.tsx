import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Package, Clock, MapPin, CreditCard, RefreshCw, ShoppingBag, Truck, ArrowRight, ShieldCheck } from 'lucide-react'
import { getUserOrdersApi, OrderData } from '../../api/ordersApi'
import { formatINR } from '../../utils/formatters'
import { Page } from '../../types'

interface MyOrdersViewProps {
  go: (page: Page) => void
}

export const MyOrdersView: React.FC<MyOrdersViewProps> = ({ go }) => {
  const [orders, setOrders] = useState<OrderData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchOrders = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getUserOrdersApi()
      setOrders(data)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  if (loading) {
    return (
      <div className="orders-loading-state-v2">
        <RefreshCw size={28} className="spinner-icon" />
        <p>Retrieving your acquisitions...</p>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="empty-orders-card-v2"
      >
        <div className="empty-orders-icon-wrap">
          <ShoppingBag size={40} className="empty-icon-spark" />
        </div>
        <h3>No Orders Placed Yet</h3>
        <p>You haven't placed any orders yet. Explore our curated collections and acquire your first piece!</p>
        <button className="button cream" onClick={() => go('shop')}>
          Start Shopping <ArrowRight size={16} />
        </button>
      </motion.div>
    )
  }

  return (
    <div className="my-orders-container-v2">
      <div className="my-orders-header-v2">
        <div>
          <h2>My Acquisitions & Orders ({orders.length})</h2>
          <p>Live status telemetry and shipment tracking across India</p>
        </div>
        <button className="refresh-orders-btn-v2" onClick={fetchOrders} title="Refresh order telemetry">
          <RefreshCw size={16} />
        </button>
      </div>

      <div className="orders-list-v2">
        {orders.map((order) => (
          <motion.div
            key={order._id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="order-card-v2"
          >
            {/* Card Header */}
            <div className="order-card-header-v2">
              <div>
                <span className="order-number-pill">{order.orderNumber}</span>
                <span className="order-date-text">
                  <Clock size={13} /> {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <span className="status-chip-ordered">
                <Truck size={13} /> {order.orderStatus.toUpperCase()}
              </span>
            </div>

            {/* Tracking Progress Bar */}
            <div className="tracking-progress-v2">
              <div className="tracking-step-v2 active">
                <div className="step-dot-v2" />
                <span>Ordered</span>
              </div>
              <div className="tracking-line-v2 active" />
              <div className="tracking-step-v2 active">
                <div className="step-dot-v2" />
                <span>Confirmed</span>
              </div>
              <div className="tracking-line-v2" />
              <div className="tracking-step-v2">
                <div className="step-dot-v2" />
                <span>In Transit</span>
              </div>
              <div className="tracking-line-v2" />
              <div className="tracking-step-v2">
                <div className="step-dot-v2" />
                <span>Delivered</span>
              </div>
            </div>

            {/* Order Items */}
            <div className="order-items-list-v2">
              {order.items.map((item, idx) => (
                <div key={idx} className="order-item-row-v2">
                  <img src={item.image} alt={item.name} className="order-item-thumb-v2" />
                  <div className="order-item-info-v2">
                    <h4>{item.name}</h4>
                    <p className="item-qty-price-v2">
                      Quantity: {item.quantity} · {formatINR(item.price)} each
                    </p>
                  </div>
                  <div className="order-item-total-v2">{formatINR(item.price * item.quantity)}</div>
                </div>
              ))}
            </div>

            {/* Card Footer Summary */}
            <div className="order-card-footer-v2">
              <div className="order-meta-details-v2">
                <div className="meta-pill-v2">
                  <CreditCard size={14} />
                  <span>{order.paymentMethod} ({order.paymentStatus || 'PAID'})</span>
                </div>
                <div className="meta-pill-v2">
                  <MapPin size={14} />
                  <span>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</span>
                </div>
              </div>
              <div className="order-grand-total-v2">
                <span>Total Amount:</span>
                <strong>{formatINR(order.totalAmount)}</strong>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
