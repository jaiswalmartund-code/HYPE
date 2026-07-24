import { request } from './client'
import { Story } from '../types'

export const storiesApi = {
  getStories: () => {
    return request<Story[]>('/stories')
  },

  likeStory: (id: string) => {
    return request<Story>(`/stories/${id}/like`, {
      method: 'POST'
    })
  }
}
