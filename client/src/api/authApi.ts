import { request } from './client'
import { AuthData, User } from '../types'

export async function loginApi(email: string, password: string): Promise<AuthData> {
  return request<AuthData>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  })
}

export async function registerApi(name: string, email: string, password: string): Promise<AuthData> {
  return request<AuthData>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password })
  })
}

export async function getMeApi(): Promise<User> {
  return request<User>('/auth/me')
}

export async function clearUsersApi(): Promise<{ message: string }> {
  return request<{ message: string }>('/auth/clear-users', {
    method: 'POST'
  })
}
