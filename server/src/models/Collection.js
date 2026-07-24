import mongoose from 'mongoose'

const collectionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    image: { type: String, required: true },
    tag: { type: String, default: 'Curated' }
  },
  { timestamps: true }
)

export const Collection = mongoose.model('Collection', collectionSchema)
