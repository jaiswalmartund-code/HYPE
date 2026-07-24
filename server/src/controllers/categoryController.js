import { Category } from '../models/Category.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// @desc    Get categories
// @route   GET /api/categories
// @access  Public
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ order: 1 })
  res.json({ success: true, count: categories.length, data: categories })
})
