import app from './src/app.js'
import { config } from './src/config/env.js'
import { connectDB } from './src/config/db.js'
import { seedDatabase } from './src/services/seedService.js'

const startServer = async () => {
  // 1. Start Listener immediately
  app.listen(config.port, () => {
    console.log(`[Server] HYPE API server running at http://localhost:${config.port}`)
  })

  // 2. Connect Database & Seed asynchronously
  try {
    await connectDB()
    await seedDatabase()
  } catch (error) {
    console.error(`[Server Warning] Database connection deferred: ${error.message}`)
  }
}

startServer()
