import mongoose from 'mongoose'

const userProfileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, default: 'Alex Morgan' },
    tier: { type: String, default: 'VIP MEMBER' },
    memberSince: { type: String, default: '2024' },
    bio: { type: String, default: 'Building a more considered everyday environment.' },
    avatar: { type: String, default: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=80' },
    ordersCount: { type: Number, default: 2 },
    wishlistCount: { type: Number, default: 18 },
    savedStoriesCount: { type: Number, default: 34 }
  },
  { timestamps: true }
)

export const UserProfile = mongoose.model('UserProfile', userProfileSchema)
