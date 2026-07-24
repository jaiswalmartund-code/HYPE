import { useState, useEffect } from 'react'
import { UserProfileData } from '../types'
import { request } from '../api/client'

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfileData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    request<UserProfileData>('/user/profile')
      .then(setProfile)
      .catch((err) => console.error('Failed to load user profile:', err))
      .finally(() => setLoading(false))
  }, [])

  return { profile, loading }
}
