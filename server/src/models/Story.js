import mongoose from 'mongoose'

const storySchema = new mongoose.Schema(
  {
    creator: { type: String, required: true },
    handle: { type: String, required: true },
    product: { type: String, required: true },
    views: { type: String, default: '10K' },
    image: { type: String, required: true },
    avatar: { type: String, required: true },
    likes: { type: Number, default: 12 }
  },
  { timestamps: true }
)

export const Story = mongoose.model('Story', storySchema)
