import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'
import { UserProfile } from '../models/UserProfile.js'
import { CartItem } from '../models/CartItem.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// Helper function to generate JWT
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || 'hype_jwt_secret_key_2026_super_secret',
    { expiresIn: '30d' }
  )
}

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    res.status(400)
    throw new Error('Please provide name, email, and password')
  }

  const userExists = await User.findOne({ email: email.toLowerCase() })

  if (userExists) {
    res.status(400)
    throw new Error('User with this email already exists')
  }

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password
  })

  if (user) {
    const token = generateToken(user._id)
    const cartCount = await CartItem.countDocuments()

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        token,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          tier: user.tier,
          memberSince: user.memberSince,
          bio: user.bio,
          ordersCount: user.ordersCount,
          wishlistCount: user.wishlistCount,
          savedStoriesCount: user.savedStoriesCount,
          activeCartCount: cartCount
        }
      }
    })
  } else {
    res.status(400)
    throw new Error('Invalid user data received')
  }
})

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    res.status(400)
    throw new Error('Please provide email and password')
  }

  // Check for user email & select password field explicitly
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password')

  if (!user) {
    res.status(401)
    throw new Error('Invalid email or password')
  }

  const isMatch = await user.matchPassword(password)

  if (!isMatch) {
    res.status(401)
    throw new Error('Invalid email or password')
  }

  const token = generateToken(user._id)
  const cartCount = await CartItem.countDocuments()

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        tier: user.tier,
        memberSince: user.memberSince,
        bio: user.bio,
        ordersCount: user.ordersCount,
        wishlistCount: user.wishlistCount,
        savedStoriesCount: user.savedStoriesCount,
        activeCartCount: cartCount
      }
    }
  })
})

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  const cartCount = await CartItem.countDocuments()

  res.json({
    success: true,
    data: {
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      avatar: req.user.avatar,
      tier: req.user.tier,
      memberSince: req.user.memberSince,
      bio: req.user.bio,
      ordersCount: req.user.ordersCount,
      wishlistCount: req.user.wishlistCount,
      savedStoriesCount: req.user.savedStoriesCount,
      activeCartCount: cartCount
    }
  })
})

// @desc    Logout / Wipe all user details from DB for this project
// @route   DELETE /api/auth/clear-users
// @access  Public
export const clearAllUsers = asyncHandler(async (req, res) => {
  await User.deleteMany({})
  await UserProfile.deleteMany({})

  res.json({
    success: true,
    message: 'All user details wiped and logged out from the database successfully.'
  })
})
