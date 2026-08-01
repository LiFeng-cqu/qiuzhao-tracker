import { useState } from 'react'
import { App, Button, Card, Divider, Space, Switch, Upload } from 'antd'
import {
  CloudDownloadOutlined,
  CloudUploadOutlined,
  DeleteOutlined,
  FileExcelOutlined,
  FileTextOutlined,
} from '@ant-design/icons'
import { api } from '../api/client'
import PageHeader from '../components/common/PageHeader'
import { useConfirm } from '../components/common/ConfirmModal'
import { useTheme } from '../context/ThemeContext'
import type { Application, ApplicationRequest, InterviewNote } from '../types'

interface BackupData {
  applications: Application[]
  notes: Record<number, InterviewNote[]>
}

/** 设置页：数据导入导出 + 外观 */
export default function SettingsPage() {
  const { message } = App.useApp()
  const confirm = useConfirm()
  const { mode, toggle } = useTheme()
  const [importing, setImporting] = useState(false)
  const [exporting, setExporting] = useState(false)

  /** 拉取全量数据（含面试笔记），供导出使用 */
  async function fetchBackup(): Promise<BackupData> {
    const page = await api.listApplications()
    const apps = page.records
    const notes: Record<number, InterviewNote[]> = {}
    await Promise.all(
      apps.map(async (a) => {
        const detail = await api.getApplication(a.id)
        notes[a.id] = detail.notes
      }),
    )
    return { applications: apps, notes }
  }

  function download(filename: string, content: BlobPart, type: string) {
    const blob = new Blob([content], { type })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  async function exportJson() {
    try {
      const data = await fetchBackup()
      download(
        `qiuzhao-backup-${new Date().toISOString().slice(0, 10)}.json`,
        JSON.stringify(data, null, 2),
        'application/json',
      )
      message.success('JSON 备份已导出')
    } catch (e) {
      message.error(e instanceof Error ? e.message : '导出失败')
    }
  }

  async function exportXlsx() {
    setExporting(true)
    try {
      const XLSX = await import('xlsx')
      const data = await fetchBackup()
      const appRows = data.applications.map((a) => ({
        公司: a.company,
        岗位: a.position,
        状态: a.status,
        投递渠道: a.channel ?? '',
        城市: a.city ?? '',
        薪资: a.salary ?? '',
        内推人: a.referrer ?? '',
        备注: a.notes ?? '',
        投递日期: a.createdAt,
      }))
      const noteRows = Object.values(data.notes)
        .flat()
        .map((n) => ({
          所属投递ID: n.applicationId,
          轮次: n.round ?? '',
          面试日期: n.noteDate ?? '',
          复盘内容: n.content ?? '',
          问题记录: n.questions ?? '',
          自评: n.selfRating ?? '',
        }))
      const wb = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(appRows), '投递记录')
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(noteRows), '面试笔记')
      XLSX.writeFile(wb, `qiuzhao-applications-${new Date().toISOString().slice(0, 10)}.xlsx`)
      message.success('Excel 已导出')
    } catch (e) {
      message.error(e instanceof Error ? e.message : '导出失败')
    } finally {
      setExporting(false)
    }
  }

  async function importJson(file: File) {
    setImporting(true)
    try {
      const text = await file.text()
      const data = JSON.parse(text) as BackupData
      if (!Array.isArray(data.applications)) {
        throw new Error('文件格式不正确：缺少 applications 数组')
      }
      const idMap = new Map<number, number>()
      for (const app of data.applications) {
        const req: ApplicationRequest = {
          company: app.company,
          position: app.position,
          channel: app.channel,
          city: app.city,
          salary: app.salary,
          referrer: app.referrer,
          url: app.url,
          status: app.status,
          statusDates: app.statusDates,
          notes: app.notes,
        }
        const created = await api.createApplication(req)
        idMap.set(app.id, created.id)
      }
      const notes = data.notes ?? {}
      for (const [oldId, list] of Object.entries(notes)) {
        const newId = idMap.get(Number(oldId))
        if (newId == null) continue
        for (const n of list) {
          await api.addNote(newId, {
            round: n.round,
            noteDate: n.noteDate,
            content: n.content,
            questions: n.questions,
            selfRating: n.selfRating,
          })
        }
      }
      message.success(`导入成功：${data.applications.length} 条记录`)
    } catch (e) {
      message.error(e instanceof Error ? e.message : '导入失败')
    } finally {
      setImporting(false)
    }
  }

  const clearAll = () => {
    confirm(
      async () => {
        try {
          const page = await api.listApplications()
          for (const app of page.records) {
            await api.deleteApplication(app.id)
          }
          message.success('已清空全部数据')
        } catch (e) {
          message.error(e instanceof Error ? e.message : '清空失败')
        }
      },
      { title: '清空全部数据', content: '将删除所有投递记录和面试笔记，且不可恢复。建议先导出备份。' },
    )
  }

  return (
    <div>
      <PageHeader title="设置" subtitle="数据备份、导入导出与外观" />

      <Card title="数据导出" size="small" style={{ marginBottom: 16 }}>
        <Space wrap>
          <Button icon={<FileExcelOutlined />} loading={exporting} onClick={exportXlsx}>
            导出 Excel（.xlsx）
          </Button>
          <Button icon={<FileTextOutlined />} onClick={() => (window.location.href = api.csvUrl())}>
            导出 CSV
          </Button>
          <Button icon={<CloudDownloadOutlined />} onClick={exportJson}>
            导出 JSON 备份
          </Button>
        </Space>
        <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 8 }}>
          Excel 包含「投递记录」和「面试笔记」两个工作表；CSV 可直接用 Excel 打开（UTF-8 带 BOM，中文不乱码）。
        </div>
      </Card>

      <Card title="数据导入" size="small" style={{ marginBottom: 16 }}>
        <Upload
          accept=".json,application/json"
          showUploadList={false}
          beforeUpload={(file) => {
            void importJson(file)
            return false
          }}
          disabled={importing}
        >
          <Button icon={<CloudUploadOutlined />} loading={importing}>
            导入 JSON 备份
          </Button>
        </Upload>
        <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 8 }}>
          导入会新增记录（不清除现有数据），请先确认备份文件来自本系统。
        </div>
      </Card>

      <Card title="外观" size="small" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>暗色模式</span>
          <Switch checked={mode === 'dark'} onChange={toggle} />
        </div>
      </Card>

      <Divider />

      <Card size="small">
        <Button danger icon={<DeleteOutlined />} onClick={clearAll}>
          清空全部数据
        </Button>
        <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 8 }}>
          删除所有投递记录与面试笔记，此操作不可恢复。
        </div>
      </Card>
    </div>
  )
}
