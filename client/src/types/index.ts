export type Page = 'shop' | 'discover' | 'product' | 'profile' | 'studio' | 'login' | 'category'

export interface Product {
  _id?: string
  name: string
  brand: string
  price: number
  rating: string
  image: string
  tag: string
  category?: string
  description?: string
  inStock?: boolean
}

export interface CartLine {
  _id?: string
  productName: string
  quantity: number
  selectedColor?: string
  product: Product
}

export interface Story {
  _id?: string
  creator: string
  handle: string
  product: string
  views: string
  image: string
  avatar: string
  likes?: number
}

export interface Collection {
  _id?: string
  title: string
  subtitle: string
  image: string
  tag?: string
}

export interface CategoryItem {
  _id?: string
  name: string
  slug: string
  categoryKey?: string
  image?: string
  tagline?: string
  order: number
}

export interface GuideItem {
  _id?: string
  title: string
  type: string
  readTime: string
  image: string
}

export interface UserProfileData {
  _id?: string
  name: string
  email?: string
  tier: string
  memberSince: string
  bio: string
  avatar?: string
  emojiSymbol?: string
  ordersCount: number
  wishlistCount: number
  savedStoriesCount: number
  activeCartCount?: number
}

export interface User {
  _id: string
  name: string
  email: string
  avatar?: string
  emojiSymbol?: string
  tier: string
  memberSince: string
  bio: string
  ordersCount: number
  wishlistCount: number
  savedStoriesCount: number
  activeCartCount?: number
}

export interface AuthData {
  token: string
  user: User
}

export interface StudioStatData {
  stats: { label: string; value: string }[]
  productCount: number
  growthRate: string
}

export interface ApiResponse<T> {
  success: boolean
  count?: number
  data: T
  message?: string
}
