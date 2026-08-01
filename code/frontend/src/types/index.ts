// 与后端对齐的领域类型定义

/** 投递状态 */
export type ApplicationStatus =
  | 'draft'
  | 'applied'
  | 'written_test'
  | 'one_screen'
  | 'second_screen'
  | 'third_screen'
  | 'hr'
  | 'offer'
  | 'rejected'
  | 'closed'

/** 面试笔记 */
export interface InterviewNote {
  id: number
  applicationId: number
  round: string | null
  noteDate: string | null // YYYY-MM-DD
  content: string | null
  questions: string | null
  selfRating: number | null
  createdAt: string
  updatedAt: string
}

/** 投递记录 */
export interface Application {
  id: number
  company: string
  position: string
  channel: string | null
  city: string | null
  salary: string | null
  referrer: string | null
  url: string | null
  status: ApplicationStatus
  statusDates: Record<string, string>
  notes: string | null
  createdAt: string
  updatedAt: string
}

/** 投递记录详情（含面试笔记） */
export interface ApplicationDetail {
  application: Application
  notes: InterviewNote[]
}

/** 投递记录新增/编辑请求 */
export interface ApplicationRequest {
  company: string
  position: string
  channel?: string | null
  city?: string | null
  salary?: string | null
  referrer?: string | null
  url?: string | null
  status?: ApplicationStatus
  statusDates?: Record<string, string>
  notes?: string | null
}

/** 面试笔记请求 */
export interface InterviewNoteRequest {
  round?: string | null
  noteDate?: string | null
  content?: string | null
  questions?: string | null
  selfRating?: number | null
}

/** 分页结果 */
export interface Page<T> {
  records: T[]
  total: number
  current: number
  size: number
}

/** 状态计数 */
export interface StatusCount {
  status: string
  count: number
}

/** 看板汇总 */
export interface SummaryVO {
  total: number
  inProgress: number
  offer: number
  rejected: number
  closed: number
  offerRate: number
  statusDistribution: StatusCount[]
}

/** 每周投递趋势 */
export interface WeekTrend {
  week: string
  count: number
}
