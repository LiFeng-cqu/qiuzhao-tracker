import type { ApplicationStatus } from '../types'

/** 状态主链顺序（含终止态） */
export const STATUS_ORDER: ApplicationStatus[] = [
  'draft',
  'applied',
  'written_test',
  'one_screen',
  'second_screen',
  'third_screen',
  'hr',
  'offer',
  'rejected',
  'closed',
]

/** 状态中文名 */
export const STATUS_LABEL: Record<ApplicationStatus, string> = {
  draft: '待投递',
  applied: '已投递',
  written_test: '笔试',
  one_screen: '一面',
  second_screen: '二面',
  third_screen: '三面',
  hr: 'HR面',
  offer: 'Offer',
  rejected: '已拒绝',
  closed: '已结束',
}

/** 主链状态（不含终止态），用于步骤条 */
export const MAIN_CHAIN: ApplicationStatus[] = [
  'draft',
  'applied',
  'written_test',
  'one_screen',
  'second_screen',
  'third_screen',
  'hr',
]

/** 终止态：流程结束 */
export const TERMINAL_STATUSES: ApplicationStatus[] = ['offer', 'rejected', 'closed']

/** 状态颜色（状态徽章用：颜色 + 图标 + 文案三件套） */
export const STATUS_COLOR: Record<ApplicationStatus, string> = {
  draft: '#8c8c8c',
  applied: '#1677ff',
  written_test: '#13c2c2',
  one_screen: '#722ed1',
  second_screen: '#9254de',
  third_screen: '#b37feb',
  hr: '#faad14',
  offer: '#0ca30c',
  rejected: '#d03b3b',
  closed: '#595959',
}

/** 主链上各状态可推进的下一状态（步骤条推荐按钮） */
export const NEXT_STATUS_MAP: Partial<Record<ApplicationStatus, ApplicationStatus[]>> = {
  draft: ['applied'],
  applied: ['written_test', 'one_screen'],
  written_test: ['one_screen'],
  one_screen: ['second_screen'],
  second_screen: ['third_screen', 'hr'],
  third_screen: ['hr'],
  hr: ['offer', 'rejected'],
}
