import { useMemo } from 'react'
import type { EChartsCoreOption } from 'echarts/core'
import { getChartTheme, tooltipStyle } from '../../utils/chartTheme'
import { useTheme } from '../../context/ThemeContext'
import EChart from '../charts/EChart'
import type { StatusCount } from '../../types'

interface Props {
  statusDistribution: StatusCount[]
  total: number
  height?: number
}

const STAGE_NAMES = ['投递', '笔试', '面试', 'Offer']

/** 转化漏斗四段色板：靛蓝 → 天青 → 紫 → 翠绿 */
const FUNNEL_COLORS = ['#6366f1', '#0ea5e9', '#8b5cf6', '#10b981']

/**
 * 转化漏斗：投递 → 笔试 → 面试 → Offer。
 * 用当前各状态的人数近似「至少到达该阶段」的数量。
 */
export default function FunnelChart({ statusDistribution, total, height }: Props) {
  const { mode } = useTheme()
  const t = getChartTheme(mode)

  const count = (statuses: string[]) =>
    statusDistribution.filter((d) => statuses.includes(d.status)).reduce((s, d) => s + d.count, 0)

  const stages = [
    total, // 投递 = 全部
    count(['written_test', 'one_screen', 'second_screen', 'third_screen', 'hr', 'offer']),
    count(['one_screen', 'second_screen', 'third_screen', 'hr', 'offer']),
    count(['offer']),
  ]

  const hasData = total > 0

  const option = useMemo<EChartsCoreOption>(
    () => ({
      tooltip: tooltipStyle(t, '{b}: <b>{c}</b> 条 ({d}%)'),
      legend: {
        bottom: 0,
        icon: 'circle',
        itemWidth: 8,
        itemHeight: 8,
        itemGap: 24,
        textStyle: { color: t.subTextColor, fontSize: 12 },
      },
      series: hasData
        ? [
            {
              name: '转化漏斗',
              type: 'funnel',
              left: '10%',
              top: 20,
              bottom: 50,
              width: '80%',
              minSize: '12%',
              maxSize: '100%',
              sort: 'none',
              gap: 4,
              label: {
                show: true,
                position: 'inside',
                formatter: '{b}\n{c}',
                color: '#fff',
                fontWeight: 600,
                fontSize: 13,
                lineHeight: 18,
              },
              labelLine: { show: false },
              itemStyle: { borderColor: t.surface, borderWidth: 2 },
              data: stages.map((value, i) => ({
                name: STAGE_NAMES[i],
                value,
                itemStyle: { color: FUNNEL_COLORS[i] },
              })),
            },
          ]
        : [],
      graphic: !hasData
        ? [
            {
              type: 'text',
              left: 'center',
              top: 'middle',
              style: { text: '暂无数据', fill: t.subTextColor, fontSize: 14 },
            },
          ]
        : [],
    }),
    [t, hasData, stages],
  )

  return <EChart option={option} height={height ?? 300} />
}
