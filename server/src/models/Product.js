import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    rating: { type: String, default: '4.8' },
    image: { type: String, required: true },
    tag: { type: String, default: 'New' },
    category: { type: String, default: 'Home & living' },
    description: { type: String, default: '' },
    inStock: { type: Boolean, default: true }
  },
  { timestamps: true }
)

export const Product = mongoose.model('Product', productSchema)
