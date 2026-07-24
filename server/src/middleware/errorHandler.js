import { config } from '../config/env.js'

export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500
  console.error(`[Error] ${req.method} ${req.originalUrl}: ${err.message}`)
  
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: config.nodeEnv === 'development' ? err.stack : undefined
  })
}

export const notFoundHandler = (req, res, next) => {
  res.status(404)
  next(new Error(`Route Not Found - ${req.originalUrl}`))
}
