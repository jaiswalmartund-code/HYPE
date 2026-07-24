import mongoose from 'mongoose'

const cartItemSchema = new mongoose.Schema(
  {
    productName: { type: String, required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: { type: Number, required: true, default: 1, min: 1 },
    selectedColor: { type: String, default: 'Default' }
  },
  { timestamps: true }
)

export const CartItem = mongoose.model('CartItem', cartItemSchema)
