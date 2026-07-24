import { request } from './client'
import { Collection } from '../types'

export const collectionsApi = {
  getCollections: () => {
    return request<Collection[]>('/collections')
  }
}
