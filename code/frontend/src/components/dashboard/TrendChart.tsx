import { useMemo } from 'react'
import * as echarts from 'echarts/core'
import type { EChartsCoreOption } from 'echarts/core'
import { getChartTheme, tooltipStyle } from '../../utils/chartTheme'
import { useTheme } from '../../context/ThemeContext'
import EChart from '../charts/EChart'
import type { WeekTrend } from '../../types'

interface Props {
  data: WeekTrend[]
  height?: number
}

const PRIMARY = '#6366f1'
const VIOLET = '#8b5cf6'

/** 投递趋势图：每周新增（渐变面积）+ 累计（折线），主题化坐标轴与 tooltip */
export default function TrendChart({ data, height }: Props) {
  const { mode } = useTheme()
  const t = getChartTheme(mode)
  const weeks = data.map((d) => d.week)
  const weekly = data.map((d) => d.count)

  // 累计曲线
  let acc = 0
  const cumulative = weekly.map((c) => (acc += c))
  const hasData = data.length > 0

  const option = useMemo<EChartsCoreOption>(
    () => ({
      tooltip: {
        ...tooltipStyle(t),
        trigger: 'axis',
        axisPointer: { type: 'line', lineStyle: { color: t.axisColor, type: 'dashed' } },
      },
      legend: {
        bottom: 0,
        icon: 'circle',
        itemWidth: 8,
        itemHeight: 8,
        itemGap: 24,
        textStyle: { color: t.subTextColor, fontSize: 12 },
      },
      grid: { left: 16, right: 20, top: 20, bottom: 36, containLabel: true },
      xAxis: {
        type: 'category',
        data: weeks,
        boundaryGap: false,
        axisLine: { lineStyle: { color: t.axisColor } },
        axisLabel: { color: t.subTextColor, fontSize: 12 },
        axisTick: { show: false },
      },
      yAxis: {
        type: 'value',
        minInterval: 1,
        axisLine: { show: false },
        axisLabel: { color: t.subTextColor, fontSize: 12 },
        splitLine: { lineStyle: { color: t.splitColor, type: 'dashed' } },
      },
      series: hasData
        ? [
            {
              name: '每周新增',
              type: 'line',
              smooth: true,
              symbol: 'circle',
              symbolSize: 6,
              lineStyle: { width: 2.5, color: PRIMARY },
              itemStyle: { color: PRIMARY },
              areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: 'rgba(99, 102, 241, 0.35)' },
                  { offset: 1, color: 'rgba(99, 102, 241, 0.02)' },
                ]),
              },
              emphasis: { focus: 'series' },
              data: weekly,
            },
            {
              name: '累计投递',
              type: 'line',
              smooth: true,
              symbol: 'none',
              lineStyle: { width: 2, color: VIOLET, type: 'dashed' },
              itemStyle: { color: VIOLET },
              emphasis: { focus: 'series' },
              data: cumulative,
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
    [data, t, hasData],
  )

  return <EChart option={option} height={height ?? 300} />
}
