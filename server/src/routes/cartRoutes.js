import express from 'express'
import { getCart, addToCart, updateCartItem, removeFromCart, clearCart } from '../controllers/cartController.js'

const router = express.Router()

router.route('/')
  .get(getCart)
  .post(addToCart)
  .delete(clearCart)

router.route('/:id')
  .patch(updateCartItem)
  .delete(removeFromCart)

export default router
