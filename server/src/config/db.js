import mongoose from 'mongoose'
import { config } from './env.js'

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.mongoUri, {
      serverSelectionTimeoutMS: 8000,
      family: 4
    })
    console.log(`[Database] MongoDB Atlas connected successfully: ${conn.connection.host}/${conn.connection.name}`)
    return conn
  } catch (error) {
    console.error(`[Database Error] Atlas Connection failed: ${error.message}`)
    console.warn('[Database Fallback] Falling back to local MongoDB (database: hype_db)...')
    try {
      const fallbackConn = await mongoose.connect('mongodb://127.0.0.1:27017/hype_db', {
        serverSelectionTimeoutMS: 5000,
        family: 4
      })
      console.log(`[Database] Local fallback connected: ${fallbackConn.connection.host}/${fallbackConn.connection.name}`)
      return fallbackConn
    } catch (fallbackErr) {
      console.error(`[Database Fallback Error] Local connection also failed: ${fallbackErr.message}`)
      throw error
    }
  }
}
