import { Guide } from '../models/Guide.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// @desc    Get guides
// @route   GET /api/guides
// @access  Public
export const getGuides = asyncHandler(async (req, res) => {
  const guides = await Guide.find().sort({ createdAt: -1 })
  res.json({ success: true, count: guides.length, data: guides })
})
