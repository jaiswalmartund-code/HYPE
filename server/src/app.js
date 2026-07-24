import express from 'express'
import cors from 'cors'
import apiRoutes from './routes/index.js'
import { requestLogger } from './middleware/logger.js'
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js'

const app = express()

// Global Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(requestLogger)

// API Routes
app.use('/api', apiRoutes)

// 404 & Error Handlers
app.use(notFoundHandler)
app.use(errorHandler)

export default app
