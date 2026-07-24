import { CartItem } from '../models/CartItem.js'
import { Product } from '../models/Product.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// @desc    Get cart contents with populated product details
// @route   GET /api/cart
// @access  Public
export const getCart = asyncHandler(async (req, res) => {
  const cartItems = await CartItem.find().sort({ updatedAt: -1 })
  const products = await Product.find()

  const formattedCart = cartItems.map((item) => {
    const itemObj = item.toObject()
    const matchingProduct = products.find(
      (p) => p.name === item.productName || p._id.toString() === item.productId?.toString()
    )

    return {
      _id: itemObj._id,
      productName: itemObj.productName,
      quantity: itemObj.quantity,
      selectedColor: itemObj.selectedColor,
      product: matchingProduct || {
        name: itemObj.productName,
        brand: 'HYPE Select',
        price: 99,
        rating: '4.8',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85',
        tag: 'Featured'
      }
    }
  })

  res.json({ success: true, count: formattedCart.length, data: formattedCart })
})

// @desc    Add item to cart or increment quantity
// @route   POST /api/cart
// @access  Public
export const addToCart = asyncHandler(async (req, res) => {
  const { productName, quantity = 1, productId, selectedColor } = req.body

  if (!productName) {
    res.status(400)
    throw new Error('productName is required')
  }

  const existingItem = await CartItem.findOne({ productName })

  let item
  if (existingItem) {
    existingItem.quantity += Number(quantity)
    if (selectedColor) existingItem.selectedColor = selectedColor
    item = await existingItem.save()
  } else {
    item = await CartItem.create({
      productName,
      productId,
      quantity: Number(quantity),
      selectedColor: selectedColor || 'Default'
    })
  }

  res.status(201).json({ success: true, data: item })
})

// @desc    Update item quantity in cart
// @route   PATCH /api/cart/:id
// @access  Public
export const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body
  const { id } = req.params

  if (quantity <= 0) {
    await CartItem.findByIdAndDelete(id)
    return res.json({ success: true, message: 'Item removed from cart' })
  }

  const item = await CartItem.findByIdAndUpdate(
    id,
    { quantity: Number(quantity) },
    { new: true }
  )

  if (!item) {
    res.status(404)
    throw new Error('Cart item not found')
  }

  res.json({ success: true, data: item })
})

// @desc    Delete item from cart
// @route   DELETE /api/cart/:id
// @access  Public
export const removeFromCart = asyncHandler(async (req, res) => {
  const { id } = req.params
  const item = await CartItem.findByIdAndDelete(id)

  if (!item) {
    // Attempt deletion by productName if id is not a valid ObjectId
    await CartItem.deleteOne({ productName: id })
  }

  res.status(200).json({ success: true, message: 'Item removed from cart' })
})

// @desc    Clear entire cart
// @route   DELETE /api/cart
// @access  Public
export const clearCart = asyncHandler(async (req, res) => {
  await CartItem.deleteMany({})
  res.json({ success: true, message: 'Cart cleared successfully' })
})
