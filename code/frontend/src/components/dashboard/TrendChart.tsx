import type { EChartsCoreOption } from 'echarts/core'
import EChart from '../charts/EChart'
import type { WeekTrend } from '../../types'

interface Props {
  data: WeekTrend[]
  height?: number
}

const BLUE = '#1677ff'

/** 投递趋势图：每周新增（面积）+ 累计（折线），单轴单色 */
export default function TrendChart({ data, height }: Props) {
  const weeks = data.map((d) => d.week)
  const weekly = data.map((d) => d.count)

  // 累计曲线
  let acc = 0
  const cumulative = weekly.map((c) => (acc += c))

  const option: EChartsCoreOption = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['每周新增', '累计投递'], bottom: 0 },
    grid: { left: 40, right: 20, top: 30, bottom: 40 },
    xAxis: {
      type: 'category',
      data: weeks,
      name: '周（周一起）',
      boundaryGap: false,
    },
    yAxis: { type: 'value', minInterval: 1 },
    series: [
      {
        name: '每周新增',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        areaStyle: { opacity: 0.15 },
        lineStyle: { width: 2, color: BLUE },
        itemStyle: { color: BLUE },
        data: weekly,
      },
      {
        name: '累计投递',
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 2, color: '#722ed1', type: 'dashed' },
        itemStyle: { color: '#722ed1' },
        data: cumulative,
      },
    ],
  }
  return <EChart option={option} height={height ?? 300} />
}
