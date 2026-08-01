// 下拉选项常量

/** 投递渠道 */
export const CHANNEL_OPTIONS = [
  '官网投递',
  'Boss直聘',
  '牛客',
  '内推',
  '校招小程序',
  '邮箱投递',
  '智联招聘',
  '前程无忧',
  '其他',
]

/** 面试轮次 */
export const ROUND_OPTIONS = ['一面', '二面', '三面', 'HR面', '笔试', '加面']

/** 面试轮次颜色（面试笔记标签用） */
export const ROUND_COLOR: Record<string, string> = {
  一面: '#6366f1',
  二面: '#8b5cf6',
  三面: '#a855f7',
  'HR面': '#f59e0b',
  笔试: '#0ea5e9',
  加面: '#10b981',
}

/** 自评选项 */
export const RATING_OPTIONS = [1, 2, 3, 4, 5]
