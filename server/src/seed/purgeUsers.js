import mongoose from 'mongoose'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.join(__dirname, '../../.env') })

const purge = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://db_martund:mahii2005@cluster0.g2u88xf.mongodb.net/hype_db?retryWrites=true&w=majority&appName=Cluster0'
    await mongoose.connect(mongoUri)
    console.log('Connected to MongoDB Atlas...')

    const userCountBefore = await mongoose.connection.db.collection('users').countDocuments().catch(() => 0)
    const userProfileCountBefore = await mongoose.connection.db.collection('userprofiles').countDocuments().catch(() => 0)

    console.log(`Before Purge: Users=${userCountBefore}, UserProfiles=${userProfileCountBefore}`)

    await mongoose.connection.db.collection('users').deleteMany({})
    await mongoose.connection.db.collection('userprofiles').deleteMany({})

    const userCountAfter = await mongoose.connection.db.collection('users').countDocuments().catch(() => 0)
    const userProfileCountAfter = await mongoose.connection.db.collection('userprofiles').countDocuments().catch(() => 0)

    console.log(`After Purge: Users=${userCountAfter}, UserProfiles=${userProfileCountAfter}`)
    console.log('SUCCESS: Every user detail has been logged out and purged from DB.')

    process.exit(0)
  } catch (err) {
    console.error('Error purging users:', err)
    process.exit(1)
  }
}

purge()
