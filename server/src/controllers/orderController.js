import { Order } from '../models/Order.js'
import { CartItem } from '../models/CartItem.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// Helper to generate unique order number
const generateOrderNumber = () => {
  const randomDigits = Math.floor(10000 + Math.random() * 90000)
  return `HYP-${randomDigits}`
}

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const createOrder = asyncHandler(async (req, res) => {
  const { items, totalAmount, shippingAddress, paymentMethod } = req.body

  if (!items || items.length === 0) {
    res.status(400)
    throw new Error('No order items provided')
  }

  // Calculate estimated delivery (3 to 5 days from today)
  const deliveryDate = new Date()
  deliveryDate.setDate(deliveryDate.getDate() + 4)
  const estimatedDelivery = deliveryDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })

  const order = await Order.create({
    user: req.user._id,
    orderNumber: generateOrderNumber(),
    items,
    totalAmount,
    shippingAddress: shippingAddress || {
      fullName: req.user.name,
      address: '42 MG Road, Indiranagar',
      city: 'Bengaluru',
      postalCode: '560038',
      phone: '+91 98765 43210'
    },
    paymentMethod: paymentMethod || 'UPI / GPay',
    paymentStatus: 'Paid',
    orderStatus: 'Ordered',
    estimatedDelivery
  })

  // Clear cart after order creation
  await CartItem.deleteMany({})

  res.status(201).json({
    success: true,
    message: 'Order placed successfully',
    data: order
  })
})

// @desc    Get logged in user orders
// @route   GET /api/orders
// @access  Private
export const getUserOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })

  res.json({
    success: true,
    data: orders
  })
})

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)

  if (!order) {
    res.status(404)
    throw new Error('Order not found')
  }

  if (order.user.toString() !== req.user._id.toString()) {
    res.status(401)
    throw new Error('Not authorized to view this order')
  }

  res.json({
    success: true,
    data: order
  })
})
