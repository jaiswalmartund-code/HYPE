import { Story } from '../models/Story.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// @desc    Get discover stories
// @route   GET /api/stories
// @access  Public
export const getStories = asyncHandler(async (req, res) => {
  const stories = await Story.find().sort({ createdAt: -1 })
  res.json({ success: true, count: stories.length, data: stories })
})

// @desc    Like a story
// @route   POST /api/stories/:id/like
// @access  Public
export const likeStory = asyncHandler(async (req, res) => {
  const story = await Story.findByIdAndUpdate(
    req.params.id,
    { $inc: { likes: 1 } },
    { new: true }
  )
  if (!story) {
    res.status(404)
    throw new Error('Story not found')
  }
  res.json({ success: true, data: story })
})
