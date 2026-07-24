export function formatINR(price: number): string {
  if (typeof price !== 'number' || isNaN(price)) return '₹0'
  return `₹${price.toLocaleString('en-IN')}`
}
