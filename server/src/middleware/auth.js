import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const protect = asyncHandler(async (req, res, next) => {
  let token

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1]
  }

  if (!token) {
    res.status(401)
    throw new Error('Not authorized to access this route')
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'hype_jwt_secret_key_2026_super_secret'
    )
    req.user = await User.findById(decoded.id).select('-password')
    
    if (!req.user) {
      res.status(401)
      throw new Error('User specified in token no longer exists')
    }

    next()
  } catch (error) {
    res.status(401)
    throw new Error('Not authorized, token failed')
  }
})
