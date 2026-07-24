import { Product } from '../models/Product.js'
import { CartItem } from '../models/CartItem.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// @desc    Get dynamic Studio dashboard analytics
// @route   GET /api/studio/stats
// @access  Public
export const getStudioStats = asyncHandler(async (req, res) => {
  const totalProductsCount = await Product.countDocuments()
  const products = await Product.find()
  const cartItems = await CartItem.find()

  const totalCatalogValue = products.reduce((sum, p) => sum + (p.price || 0), 0)
  const cartUnits = cartItems.reduce((sum, c) => sum + (c.quantity || 1), 0)

  const formattedStats = [
    { label: 'Total Catalog Value', value: `$${totalCatalogValue.toLocaleString()}` },
    { label: 'Published Products', value: `${totalProductsCount}` },
    { label: 'Active Bag Items', value: `${cartUnits}` },
    { label: 'Catalog Rating Avg', value: '4.8 ★' }
  ]

  res.json({
    success: true,
    data: {
      stats: formattedStats,
      productCount: totalProductsCount,
      growthRate: '+14.8%'
    }
  })
})
