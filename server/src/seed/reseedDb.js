import mongoose from 'mongoose'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import { seedDatabase } from '../services/seedService.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.join(__dirname, '../../.env') })

const run = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://db_martund:mahii2005@cluster0.g2u88xf.mongodb.net/hype_db?retryWrites=true&w=majority&appName=Cluster0'
    await mongoose.connect(mongoUri)
    console.log('Connected to MongoDB...')
    await seedDatabase()
    console.log('RESEED COMPLETE!')
    process.exit(0)
  } catch (err) {
    console.error('Reseed error:', err)
    process.exit(1)
  }
}

run()
