import { useEffect, useRef } from 'react'
import * as echarts from 'echarts/core'
import type { EChartsCoreOption } from 'echarts/core'
import { PieChart, LineChart, BarChart, FunnelChart } from 'echarts/charts'
import {
  TooltipComponent,
  LegendComponent,
  GridComponent,
  TitleComponent,
  GraphicComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import langZH from 'echarts/i18n/langZH-obj'
import { useTheme } from '../../context/ThemeContext'

// 注册中文 locale
echarts.registerLocale('ZH', langZH as Parameters<typeof echarts.registerLocale>[1])

// 按需注册，控制打包体积
echarts.use([
  PieChart,
  LineChart,
  BarChart,
  FunnelChart,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  TitleComponent,
  GraphicComponent,
  CanvasRenderer,
])

interface EChartProps {
  option: EChartsCoreOption
  height?: number
  className?: string
}

/**
 * 通用 ECharts 包装器：负责 init / setOption / resize / dispose。
 * 跟随全局明暗模式重建（mode 变化时 option 引用也会更新，一并触发重绘）。
 */
export default function EChart({ option, height = 320, className }: EChartProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { mode } = useTheme()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const chart = echarts.init(el, undefined, { locale: 'ZH' })
    chart.setOption({ ...option, backgroundColor: 'transparent' })
    const observer = new ResizeObserver(() => chart.resize())
    observer.observe(el)
    return () => {
      observer.disconnect()
      chart.dispose()
    }
  }, [option, mode])

  return <div ref={ref} className={className} style={{ height, width: '100%' }} />
}
