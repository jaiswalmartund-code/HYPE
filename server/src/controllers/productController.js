import { Product } from '../models/Product.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// @desc    Fetch all products with optional category or search filter
// @route   GET /api/products
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
  const { category, search } = req.query
  const query = {}

  if (category && category !== 'All') {
    query.category = category
  }

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { brand: { $regex: search, $options: 'i' } },
      { tag: { $regex: search, $options: 'i' } }
    ]
  }

  const products = await Product.find(query).sort({ createdAt: -1 })
  res.json({ success: true, count: products.length, data: products })
})

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }
  res.json({ success: true, data: product })
})

// @desc    Create a new product (Studio feature)
// @route   POST /api/products
// @access  Public
export const createProduct = asyncHandler(async (req, res) => {
  const { name, brand, price, rating, image, tag, category, description } = req.body

  if (!name || !brand || !price || !image) {
    res.status(400)
    throw new Error('Missing required product fields (name, brand, price, image)')
  }

  const product = await Product.create({
    name,
    brand,
    price: Number(price),
    rating: rating || '4.8',
    image,
    tag: tag || 'New arrival',
    category: category || 'Home & living',
    description: description || ''
  })

  res.status(201).json({ success: true, data: product })
})
