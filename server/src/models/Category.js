import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true },
    categoryKey: { type: String, default: 'All' },
    image: { type: String, required: true },
    tagline: { type: String, default: '' },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
)

export const Category = mongoose.model('Category', categorySchema)
