import { useState, useEffect, useCallback } from 'react'
import { Story } from '../types'
import { storiesApi } from '../api/storiesApi'

export function useStories() {
  const [stories, setStories] = useState<Story[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  const fetchStories = useCallback(async () => {
    try {
      setLoading(true)
      const data = await storiesApi.getStories()
      setStories(data || [])
    } catch (err: any) {
      console.error('Error fetching stories from backend API:', err.message)
      setStories([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStories()
  }, [fetchStories])

  const likeStory = async (id: string) => {
    setStories(prev =>
      prev.map(story =>
        story._id === id || story.creator === id
          ? { ...story, likes: (story.likes || 0) + 1 }
          : story
      )
    )
    try {
      if (id && id.length > 10) {
        await storiesApi.likeStory(id)
      }
    } catch (err) {
      // Keep optimistic update
    }
  }

  return { stories, loading, likeStory, refetch: fetchStories }
}
