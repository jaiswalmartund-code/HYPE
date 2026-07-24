import express from 'express'
import productRoutes from './productRoutes.js'
import cartRoutes from './cartRoutes.js'
import storyRoutes from './storyRoutes.js'
import collectionRoutes from './collectionRoutes.js'
import authRoutes from './authRoutes.js'
import orderRoutes from './orderRoutes.js'
import { getCategories } from '../controllers/categoryController.js'
import { getGuides } from '../controllers/guideController.js'
import { getUserProfile } from '../controllers/userController.js'
import { getStudioStats } from '../controllers/studioController.js'

const router = express.Router()

router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'HYPE E-Commerce API',
    timestamp: new Date().toISOString()
  })
})

router.use('/auth', authRoutes)
router.use('/products', productRoutes)
router.use('/cart', cartRoutes)
router.use('/stories', storyRoutes)
router.use('/collections', collectionRoutes)
router.use('/orders', orderRoutes)


router.get('/categories', getCategories)
router.get('/guides', getGuides)
router.get('/user/profile', getUserProfile)
router.get('/studio/stats', getStudioStats)

export default router

