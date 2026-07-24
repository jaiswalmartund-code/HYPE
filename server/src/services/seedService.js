import { Product } from '../models/Product.js'
import { Story } from '../models/Story.js'
import { Collection } from '../models/Collection.js'
import { Category } from '../models/Category.js'
import { Guide } from '../models/Guide.js'
import {
  initialProducts,
  initialStories,
  initialCollections,
  initialCategories,
  initialGuides
} from '../seed/initialData.js'

export const seedDatabase = async () => {
  try {
    const productCount = await Product.countDocuments()
    // Always refresh products if less than 15 or prices not in INR range
    const sampleProduct = await Product.findOne()
    if (productCount < 15 || (sampleProduct && sampleProduct.price < 1000)) {
      await Product.deleteMany({})
      await Product.insertMany(initialProducts)
      console.log(`[Seed] Seeded ${initialProducts.length} initial products in INR.`)
    }

    const storyCount = await Story.countDocuments()
    if (storyCount === 0) {
      await Story.insertMany(initialStories)
      console.log(`[Seed] Seeded ${initialStories.length} initial stories.`)
    }

    const collectionCount = await Collection.countDocuments()
    if (collectionCount === 0) {
      await Collection.insertMany(initialCollections)
      console.log(`[Seed] Seeded ${initialCollections.length} initial collections.`)
    }

    // Always ensure categories are updated
    const categoryCount = await Category.countDocuments()
    if (categoryCount < 8) {
      await Category.deleteMany({})
      await Category.insertMany(initialCategories)
      console.log(`[Seed] Seeded ${initialCategories.length} rich category items.`)
    }

    const guideCount = await Guide.countDocuments()
    if (guideCount === 0) {
      await Guide.insertMany(initialGuides)
      console.log(`[Seed] Seeded ${initialGuides.length} initial guides.`)
    }
  } catch (error) {
    console.error(`[Seed Error] Database seeding failed: ${error.message}`)
  }
}
