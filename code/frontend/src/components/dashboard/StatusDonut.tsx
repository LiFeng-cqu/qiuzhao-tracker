import { useMemo } from 'react'
import type { EChartsCoreOption } from 'echarts/core'
import { STATUS_COLOR, STATUS_LABEL } from '../../constants/status'
import { getChartTheme, tooltipStyle } from '../../utils/chartTheme'
import { useTheme } from '../../context/ThemeContext'
import EChart from '../charts/EChart'
import type { StatusCount } from '../../types'

interface Props {
  data: StatusCount[]
  height?: number
}

/** 状态分布环形图：中心显示总投递数，主题化 tooltip / 图例 */
export default function StatusDonut({ data, height }: Props) {
  const { mode } = useTheme()
  const t = getChartTheme(mode)
  const total = data.reduce((s, d) => s + d.count, 0)
  const hasData = data.length > 0 && total > 0

  const option = useMemo<EChartsCoreOption>(() => {
    const visible = data.filter((d) => d.count > 0)
    return {
      color: visible.map((d) => STATUS_COLOR[d.status as keyof typeof STATUS_COLOR]),
      tooltip: tooltipStyle(t, '{b}: <b>{c}</b> 条 ({d}%)'),
      legend: {
        bottom: 0,
        type: 'scroll',
        icon: 'circle',
        itemWidth: 8,
        itemHeight: 8,
        itemGap: 20,
        textStyle: { color: t.subTextColor, fontSize: 12 },
      },
      title: hasData
        ? {
            text: String(total),
            subtext: '总投递',
            left: 'center',
            top: 'center',
            itemGap: 2,
            textStyle: { fontSize: 30, fontWeight: 700, color: t.textColor },
            subtextStyle: { fontSize: 12, color: t.subTextColor },
          }
        : undefined,
      series: hasData
        ? [
            {
              type: 'pie',
              radius: ['46%', '70%'],
              center: ['50%', '45%'],
              avoidLabelOverlap: true,
              itemStyle: { borderRadius: 8, borderColor: t.surface, borderWidth: 2 },
              label: { show: false },
              emphasis: { scaleSize: 6, label: { show: true, fontWeight: 600, fontSize: 13 } },
              labelLine: { length: 12, length2: 8 },
              data: visible.map((d) => ({
                name: STATUS_LABEL[d.status as keyof typeof STATUS_LABEL] ?? d.status,
                value: d.count,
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
    }
  }, [data, t, hasData, total])

  return <EChart option={option} height={height ?? 300} />
}
