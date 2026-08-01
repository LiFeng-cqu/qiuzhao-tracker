import { useCallback, useEffect, useState } from 'react'
import { api } from '../api/client'
import type { SummaryVO, WeekTrend } from '../types'

/**
 * 加载看板统计数据（汇总 + 趋势）
 */
export function useStats() {
  const [summary, setSummary] = useState<SummaryVO | null>(null)
  const [trend, setTrend] = useState<WeekTrend[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const [s, t] = await Promise.all([api.getSummary(), api.getTrend()])
      setSummary(s)
      setTrend(t)
    } catch (e) {
      setError(e instanceof Error ? e.message : '加载统计失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return { summary, trend, loading, error, refresh }
}
