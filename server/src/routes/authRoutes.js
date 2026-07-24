import express from 'express'
import {
  registerUser,
  loginUser,
  getMe,
  clearAllUsers
} from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/me', protect, getMe)
router.delete('/clear-users', clearAllUsers)
router.post('/clear-users', clearAllUsers)

export default router
