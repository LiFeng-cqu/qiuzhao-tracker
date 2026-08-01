import { useCallback, useEffect, useState } from 'react'
import { api } from '../api/client'
import type { Application } from '../types'

/**
 * 加载全部投递记录
 */
export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const page = await api.listApplications()
      setApplications(page.records)
    } catch (e) {
      setError(e instanceof Error ? e.message : '加载失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return { applications, loading, error, refresh }
}
