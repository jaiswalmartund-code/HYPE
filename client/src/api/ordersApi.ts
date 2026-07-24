import { request } from './client'
import { CartLine } from '../types'

export interface OrderItem {
  _id?: string
  product?: string
  name: string
  price: number
  quantity: number
  image: string
  selectedColor?: string
}

export interface ShippingAddress {
  fullName: string
  address: string
  city: string
  postalCode: string
  phone: string
}

export interface OrderData {
  _id: string
  orderNumber: string
  items: OrderItem[]
  totalAmount: number
  shippingAddress: ShippingAddress
  paymentMethod: string
  paymentStatus: string
  orderStatus: 'Ordered' | 'Processing' | 'In Transit' | 'Delivered'
  estimatedDelivery?: string
  createdAt: string
}

export interface CreateOrderPayload {
  items: OrderItem[]
  totalAmount: number
  shippingAddress: ShippingAddress
  paymentMethod: string
}

export async function createOrderApi(payload: CreateOrderPayload): Promise<OrderData> {
  return request<OrderData>('/orders', {
    method: 'POST',
    body: JSON.stringify(payload)
  })
}

export async function getUserOrdersApi(): Promise<OrderData[]> {
  return request<OrderData[]>('/orders')
}

export async function getOrderByIdApi(id: string): Promise<OrderData> {
  return request<OrderData>(`/orders/${id}`)
}
