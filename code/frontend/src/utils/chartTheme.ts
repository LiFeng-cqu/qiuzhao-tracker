/** ECharts 主题色板：随明暗模式返回一套坐标轴 / tooltip / 文字颜色 */

export interface ChartTheme {
  isDark: boolean
  /** 主文字色（坐标轴标签、图例） */
  textColor: string
  /** 次级文字色（辅助说明、空态） */
  subTextColor: string
  /** 坐标轴线颜色 */
  axisColor: string
  /** 网格分割线颜色 */
  splitColor: string
  /** tooltip 背景 / 边框 / 文字 */
  tooltipBg: string
  tooltipBorder: string
  tooltipText: string
  /** 卡片/容器表面色（图表描边隔离色） */
  surface: string
}

export function getChartTheme(mode: 'light' | 'dark'): ChartTheme {
  const isDark = mode === 'dark'
  return {
    isDark,
    textColor: isDark ? '#c7cbe0' : '#4b5366',
    subTextColor: isDark ? '#8a93ab' : '#8a91a5',
    axisColor: isDark ? '#4a5268' : '#d6d9e3',
    splitColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(16,24,40,0.06)',
    tooltipBg: isDark ? '#1e2333' : '#ffffff',
    tooltipBorder: isDark ? '#3a4155' : '#e7e9f2',
    tooltipText: isDark ? '#e8eaf2' : '#1a1d2e',
    surface: isDark ? '#151827' : '#ffffff',
  }
}

/** 统一 tooltip 样式（圆角 + 阴影 + 主题化背景） */
export function tooltipStyle(t: ChartTheme, formatter?: string) {
  return {
    trigger: 'item',
    backgroundColor: t.tooltipBg,
    borderColor: t.tooltipBorder,
    borderWidth: 1,
    textStyle: { color: t.tooltipText, fontSize: 13 },
    padding: [8, 14],
    extraCssText: 'box-shadow:0 8px 24px rgba(16,24,40,0.12);border-radius:10px;',
    formatter,
  }
}
