import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CreditCard, Smartphone, Building2, Banknote, ShieldCheck, CheckCircle2, ArrowRight, ArrowLeft, Truck, Package, Sparkles, Copy, Check } from 'lucide-react'
import { CartLine, Page } from '../../types'
import { formatINR } from '../../utils/formatters'
import { createOrderApi } from '../../api/ordersApi'

interface CheckoutModalProps {
  lines: CartLine[]
  totalAmount: number
  close: () => void
  onOrderSuccess: () => void
  go: (page: Page) => void
  message: (msg: string) => void
}

type StepType = 'address' | 'delivery' | 'payment' | 'success'
type PaymentMethodType = 'UPI / GPay' | 'Credit / Debit Card' | 'Net Banking' | 'Cash on Delivery'
type DeliveryOptionType = 'standard' | 'express'

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  lines,
  totalAmount,
  close,
  onOrderSuccess,
  go,
  message
}) => {
  const [step, setStep] = useState<StepType>('address')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('UPI / GPay')
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOptionType>('standard')
  
  // Recipient Shipping State
  const [fullName, setFullName] = useState('Alex Morgan')
  const [address, setAddress] = useState('42 MG Road, Indiranagar')
  const [city, setCity] = useState('Bengaluru')
  const [postalCode, setPostalCode] = useState('560038')
  const [phone, setPhone] = useState('+91 98765 43210')
  
  // Payment state inputs
  const [upiId, setUpiId] = useState('alex@okaxis')
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay')
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892')
  const [cardHolder, setCardHolder] = useState('ALEX MORGAN')
  const [cardExpiry, setCardExpiry] = useState('08/29')
  const [selectedBank, setSelectedBank] = useState('HDFC Bank')

  const [copiedId, setCopiedId] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [placedOrderNumber, setPlacedOrderNumber] = useState('')

  const deliveryFee = deliveryOption === 'express' ? 299 : 0
  const finalTotalAmount = totalAmount + deliveryFee

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName || !address || !city || !postalCode || !phone) {
      message('Please fill in recipient name, address, city, and phone number.')
      return
    }
    setStep('delivery')
  }

  const handleDeliverySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep('payment')
  }

  const handleCompletePayment = async () => {
    setIsProcessing(true)

    try {
      const orderItems = lines.map((line) => ({
        product: line.product._id,
        name: line.product.name || line.productName,
        price: line.product.price,
        quantity: line.quantity,
        image: line.product.image,
        selectedColor: line.selectedColor
      }))

      const orderData = await createOrderApi({
        items: orderItems,
        totalAmount: finalTotalAmount,
        shippingAddress: { fullName, address, city, postalCode, phone },
        paymentMethod
      })

      setPlacedOrderNumber(orderData.orderNumber || `HYP-${Math.floor(100000 + Math.random() * 900000)}`)
      setIsProcessing(false)
      setStep('success')
      onOrderSuccess()
    } catch (err: any) {
      setIsProcessing(false)
      message(`Payment error: ${err.message || 'Failed to complete order checkout'}`)
    }
  }

  const copyOrderNumber = () => {
    navigator.clipboard.writeText(placedOrderNumber || 'HYP-948120')
    setCopiedId(true)
    message('Order ID copied to clipboard!')
    setTimeout(() => setCopiedId(false), 2500)
  }

  return (
    <div className="checkout-modal-backdrop-v2">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        className="checkout-modal-card-v2"
      >
        <button className="modal-close-btn-v2" onClick={close} title="Close Checkout">
          <X size={20} />
        </button>

        {/* Step Progress Header Bar */}
        {step !== 'success' && (
          <div className="checkout-wizard-progress">
            <div className={`wizard-step ${step === 'address' ? 'active' : 'completed'}`}>
              <span className="step-num">1</span>
              <span className="step-text">Address</span>
            </div>
            <div className="wizard-line" />
            <div className={`wizard-step ${step === 'delivery' ? 'active' : step === 'payment' ? 'completed' : ''}`}>
              <span className="step-num">2</span>
              <span className="step-text">Delivery</span>
            </div>
            <div className="wizard-line" />
            <div className={`wizard-step ${step === 'payment' ? 'active' : ''}`}>
              <span className="step-num">3</span>
              <span className="step-text">Payment</span>
            </div>
          </div>
        )}

        {/* Step 1: Recipient Shipping Address */}
        {step === 'address' && (
          <div className="checkout-step-body">
            <h2>Shipping Destination</h2>
            <p className="checkout-subdesc">Enter recipient details for doorstep dispatch.</p>

            <form onSubmit={handleAddressSubmit} className="checkout-form-v2">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  required
                />
              </div>

              <div className="form-group">
                <label>Street Address & Landmark</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No., Street, Area, Landmark"
                  required
                />
              </div>

              <div className="form-row-two">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Bengaluru"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Pincode / Postal Code</label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="e.g. 560038"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Phone Number (Order Updates & Delivery SMS)</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div className="checkout-summary-bar">
                <span>Subtotal ({lines.length} items):</span>
                <strong>{formatINR(totalAmount)}</strong>
              </div>

              <button type="submit" className="button full cream checkout-cta-btn">
                Continue to Delivery Method <ArrowRight size={17} />
              </button>
            </form>
          </div>
        )}

        {/* Step 2: Delivery Speed Option */}
        {step === 'delivery' && (
          <div className="checkout-step-body">
            <button className="step-back-btn" onClick={() => setStep('address')}>
              <ArrowLeft size={14} /> Back to Address
            </button>
            <h2>Select Delivery Speed</h2>
            <p className="checkout-subdesc">Choose your preferred shipping timeframe.</p>

            <form onSubmit={handleDeliverySubmit} className="checkout-form-v2">
              <div className="delivery-options-list">
                <div
                  className={`delivery-tile ${deliveryOption === 'standard' ? 'selected' : ''}`}
                  onClick={() => setDeliveryOption('standard')}
                >
                  <div className="tile-left">
                    <Truck size={22} className="delivery-icon" />
                    <div>
                      <h4>Standard Express Delivery</h4>
                      <p>Delivered within 3 - 5 business days across India</p>
                    </div>
                  </div>
                  <span className="price-tag-free">FREE</span>
                </div>

                <div
                  className={`delivery-tile ${deliveryOption === 'express' ? 'selected' : ''}`}
                  onClick={() => setDeliveryOption('express')}
                >
                  <div className="tile-left">
                    <Sparkles size={22} className="delivery-icon" />
                    <div>
                      <h4>Priority Air Express Shipping</h4>
                      <p>Next-day dispatch · Air cargo priority handling</p>
                    </div>
                  </div>
                  <span className="price-tag-paid">+₹299</span>
                </div>
              </div>

              <div className="checkout-summary-bar">
                <div>
                  <span>Subtotal + Shipping:</span>
                  <small style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>
                    {deliveryOption === 'express' ? 'Includes ₹299 Priority Air Express' : 'Includes Free Standard Shipping'}
                  </small>
                </div>
                <strong>{formatINR(finalTotalAmount)}</strong>
              </div>

              <button type="submit" className="button full cream checkout-cta-btn">
                Proceed to Payment Gateway <ArrowRight size={17} />
              </button>
            </form>
          </div>
        )}

        {/* Step 3: Indian Payment Gateway */}
        {step === 'payment' && (
          <div className="checkout-step-body">
            <button className="step-back-btn" onClick={() => setStep('delivery')}>
              <ArrowLeft size={14} /> Back to Delivery
            </button>
            <h2>Payment Selection</h2>
            <p className="checkout-subdesc">256-Bit Encrypted Secure Checkout in INR (₹)</p>

            <div className="payment-method-selector-grid">
              {[
                { id: 'UPI / GPay', label: 'UPI / GPay / PhonePe', icon: Smartphone },
                { id: 'Credit / Debit Card', label: 'Credit & Debit Cards', icon: CreditCard },
                { id: 'Net Banking', label: 'Net Banking', icon: Building2 },
                { id: 'Cash on Delivery', label: 'Cash on Delivery (COD)', icon: Banknote }
              ].map((option) => {
                const IconComponent = option.icon
                const isSelected = paymentMethod === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`payment-method-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod(option.id as PaymentMethodType)}
                  >
                    <IconComponent size={20} className="pay-icon" />
                    <span>{option.label}</span>
                    <div className="custom-radio">{isSelected && <div className="radio-dot-inner" />}</div>
                  </button>
                )
              })}
            </div>

            {/* Dynamic payment input details */}
            <div className="payment-details-panel">
              {paymentMethod === 'UPI / GPay' && (
                <div>
                  <div className="upi-apps-row">
                    {['Google Pay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                      <button
                        key={app}
                        type="button"
                        className={`upi-app-chip ${selectedUpiApp === app ? 'active' : ''}`}
                        onClick={() => setSelectedUpiApp(app)}
                      >
                        {app}
                      </button>
                    ))}
                  </div>

                  <div className="form-group" style={{ marginTop: '12px' }}>
                    <label>Enter Virtual Payment Address (VPA / UPI ID)</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. alex@okaxis or mobile@upi"
                    />
                    <small style={{ color: 'rgba(255,255,255,0.5)', marginTop: '4px', display: 'block' }}>
                      Instant payment request will be sent to your {selectedUpiApp} app.
                    </small>
                  </div>
                </div>
              )}

              {paymentMethod === 'Credit / Debit Card' && (
                <div>
                  {/* Live Visual Card Preview */}
                  <div className="visual-card-preview">
                    <div className="card-top-row">
                      <CreditCard size={24} />
                      <span className="card-brand-logo">VISA</span>
                    </div>
                    <div className="card-number-display">{cardNumber || '•••• •••• •••• ••••'}</div>
                    <div className="card-bottom-row">
                      <div>
                        <small>CARDHOLDER</small>
                        <span>{cardHolder || 'ALEX MORGAN'}</span>
                      </div>
                      <div>
                        <small>EXPIRES</small>
                        <span>{cardExpiry || '08/29'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="form-group" style={{ marginTop: '14px' }}>
                    <label>Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="•••• •••• •••• ••••"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'Net Banking' && (
                <div>
                  <div className="form-group">
                    <label>Select Bank</label>
                    <select
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="dark-select"
                    >
                      <option value="HDFC Bank">HDFC Bank</option>
                      <option value="ICICI Bank">ICICI Bank</option>
                      <option value="State Bank of India">State Bank of India (SBI)</option>
                      <option value="Axis Bank">Axis Bank</option>
                      <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                    </select>
                  </div>
                  <small style={{ color: 'rgba(255,255,255,0.5)', marginTop: '6px', display: 'block' }}>
                    Redirects to secure banking portal for online verification.
                  </small>
                </div>
              )}

              {paymentMethod === 'Cash on Delivery' && (
                <div style={{ textAlign: 'center', padding: '10px 0' }}>
                  <ShieldCheck size={28} style={{ color: '#dceb9c', marginBottom: '6px' }} />
                  <p style={{ fontSize: '13px', color: '#ffffff', margin: 0 }}>
                    Pay via cash or UPI QR code scan upon doorstep delivery.
                  </p>
                </div>
              )}
            </div>

            <div className="checkout-summary-bar">
              <span>Total Payable Amount:</span>
              <strong style={{ color: '#dceb9c', fontSize: '20px' }}>{formatINR(finalTotalAmount)}</strong>
            </div>

            <button
              type="button"
              disabled={isProcessing}
              className={`button full cream checkout-cta-btn ${isProcessing ? 'loading' : ''}`}
              onClick={handleCompletePayment}
            >
              {isProcessing ? (
                'Securing Payment & Placing Order...'
              ) : (
                <>
                  Pay & Place Order {formatINR(finalTotalAmount)} <ShieldCheck size={18} />
                </>
              )}
            </button>
          </div>
        )}

        {/* Step 4: Order Success & Confirmation */}
        {step === 'success' && (
          <div className="checkout-success-body">
            <div className="success-icon-badge-v2">
              <CheckCircle2 size={54} className="success-icon-spark" />
            </div>

            <h2 className="success-title-v2">Order Placed Successfully!</h2>
            <p className="success-subtitle-v2">
              Thank you for acquiring pieces from HYPE. Your order is confirmed and scheduled for dispatch.
            </p>

            <div className="order-reference-box">
              <span className="ref-label">ORDER REFERENCE NUMBER:</span>
              <div className="ref-value-row">
                <strong>#{placedOrderNumber || 'HYP-948120'}</strong>
                <button className="copy-ref-btn" onClick={copyOrderNumber}>
                  {copiedId ? <Check size={14} /> : <Copy size={14} />} {copiedId ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="order-summary-card">
              <div className="summary-row">
                <span>Total Amount Paid:</span>
                <strong>{formatINR(finalTotalAmount)}</strong>
              </div>
              <div className="summary-row">
                <span>Payment Method:</span>
                <span className="pay-method-badge">{paymentMethod}</span>
              </div>
              <div className="summary-row">
                <span>Fulfillment Status:</span>
                <span className="status-badge-confirmed">CONFIRMED</span>
              </div>
            </div>

            <button
              type="button"
              className="button full cream checkout-cta-btn"
              onClick={() => {
                close()
                go('profile')
              }}
              style={{ marginTop: '20px', color: '#0b140e', backgroundColor: '#eae8df', fontWeight: 700 }}
            >
              View Order in My Profile <ArrowRight size={16} />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  )
}
