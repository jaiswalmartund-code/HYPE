/**
 * Express async handler wrapper to automatically forward uncaught async errors to the error middleware
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next)
}
