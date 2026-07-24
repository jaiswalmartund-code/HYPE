import { Collection } from '../models/Collection.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// @desc    Get all curated collections
// @route   GET /api/collections
// @access  Public
export const getCollections = asyncHandler(async (req, res) => {
  const collections = await Collection.find().sort({ createdAt: -1 })
  res.json({ success: true, count: collections.length, data: collections })
})
