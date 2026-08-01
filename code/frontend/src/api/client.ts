import axios from 'axios'
import type {
  Application,
  ApplicationDetail,
  ApplicationRequest,
  ApplicationStatus,
  InterviewNote,
  InterviewNoteRequest,
  Page,
  SummaryVO,
  WeekTrend,
} from '../types'

/** 后端统一返回结构 */
interface Result<T> {
  code: number
  message: string
  data: T
}

const client = axios.create({
  baseURL: '/api',
  timeout: 15000,
})

/** 解包 Result，code 非 0 抛错 */
async function req<T>(promise: Promise<{ data: Result<T> }>): Promise<T> {
  const res = await promise
  if (res.data.code !== 0) {
    throw new Error(res.data.message || '请求失败')
  }
  return res.data.data
}

export const api = {
  // ============ 投递记录 ============
  listApplications: (params: {
    page?: number
    size?: number
    keyword?: string
    status?: string
    channel?: string
  } = {}) =>
    req<Page<Application>>(
      client.get('/applications', { params: { page: 1, size: 10000, ...params } }),
    ),

  /** 获取全部记录（个人项目数据量小，一次拉全量） */
  getApplication: (id: number) =>
    req<ApplicationDetail>(client.get(`/applications/${id}`)),
  createApplication: (data: ApplicationRequest) =>
    req<Application>(client.post('/applications', data)),
  updateApplication: (id: number, data: ApplicationRequest) =>
    req<Application>(client.put(`/applications/${id}`, data)),
  deleteApplication: (id: number) =>
    req<void>(client.delete(`/applications/${id}`)),
  updateStatus: (id: number, status: ApplicationStatus) =>
    req<Application>(client.patch(`/applications/${id}/status`, { status })),

  // ============ 面试笔记 ============
  addNote: (appId: number, data: InterviewNoteRequest) =>
    req<InterviewNote>(client.post(`/applications/${appId}/notes`, data)),
  updateNote: (appId: number, noteId: number, data: InterviewNoteRequest) =>
    req<InterviewNote>(client.put(`/applications/${appId}/notes/${noteId}`, data)),
  deleteNote: (appId: number, noteId: number) =>
    req<void>(client.delete(`/applications/${appId}/notes/${noteId}`)),

  // ============ 统计 ============
  getSummary: () => req<SummaryVO>(client.get('/stats/summary')),
  getTrend: () => req<WeekTrend[]>(client.get('/stats/trend')),

  /** CSV 下载地址（通过 Vite proxy 转发） */
  csvUrl: () => '/api/applications/export/csv',
}
