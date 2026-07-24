import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'
import { CartItem } from '../models/CartItem.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// @desc    Get current user profile with dynamic active orders count
// @route   GET /api/user/profile
// @access  Public / Optional Auth
export const getUserProfile = asyncHandler(async (req, res) => {
  let user = null
  let token

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1]
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'hype_jwt_secret_key_2026_super_secret'
      )
      user = await User.findById(decoded.id).select('-password')
    } catch (e) {
      user = null
    }
  }

  // If no auth header or token invalid, check if any user exists in DB
  if (!user) {
    user = await User.findOne().select('-password')
  }

  const activeCartItemsCount = await CartItem.countDocuments()

  if (!user) {
    return res.json({
      success: true,
      data: null,
      message: 'No active authenticated user'
    })
  }

  res.json({
    success: true,
    data: {
      ...user.toObject(),
      activeCartCount: activeCartItemsCount
    }
  })
})
