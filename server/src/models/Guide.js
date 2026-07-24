import mongoose from 'mongoose'

const guideSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, required: true, default: 'BUYING GUIDE' },
    readTime: { type: String, required: true, default: '5 MIN' },
    image: { type: String, required: true }
  },
  { timestamps: true }
)

export const Guide = mongoose.model('Guide', guideSchema)
