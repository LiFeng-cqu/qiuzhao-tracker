import { useCallback, useEffect, useState } from 'react'
import { App, Button, Card, Descriptions, Space, Spin } from 'antd'
import { ArrowLeftOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons'
import { useNavigate, useParams } from 'react-router'
import { api } from '../api/client'
import ApplicationFormModal from '../components/applications/ApplicationFormModal'
import InterviewNoteFormModal from '../components/detail/InterviewNoteFormModal'
import InterviewNoteList from '../components/detail/InterviewNoteList'
import StatusFlow from '../components/detail/StatusFlow'
import { useConfirm } from '../components/common/ConfirmModal'
import { formatDate } from '../utils/date'
import type { Application, ApplicationRequest, ApplicationStatus, InterviewNote, InterviewNoteRequest } from '../types'

/** 投递详情页：状态流转 + 面试笔记 */
export default function ApplicationDetailPage() {
  const { id } = useParams<{ id: string }>()
  const appId = Number(id)
  const navigate = useNavigate()
  const { message } = App.useApp()
  const confirm = useConfirm()

  const [detail, setDetail] = useState<Application | null>(null)
  const [notes, setNotes] = useState<InterviewNote[]>([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  // 编辑投递
  const [editOpen, setEditOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  // 笔记弹窗
  const [noteOpen, setNoteOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<InterviewNote | null>(null)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      const data = await api.getApplication(appId)
      setDetail(data.application)
      setNotes(data.notes)
    } catch (e) {
      message.error(e instanceof Error ? e.message : '加载失败')
      navigate('/applications', { replace: true })
    } finally {
      setLoading(false)
    }
  }, [appId, message, navigate])

  useEffect(() => {
    void load()
  }, [load])

  const handleStatusChange = async (status: ApplicationStatus) => {
    setBusy(true)
    try {
      await api.updateStatus(appId, status)
      message.success(`状态已更新`)
      await load()
    } catch (e) {
      message.error(e instanceof Error ? e.message : '更新失败')
    } finally {
      setBusy(false)
    }
  }

  const handleEditSubmit = async (values: ApplicationRequest) => {
    setSubmitting(true)
    try {
      await api.updateApplication(appId, values)
      message.success('已保存')
      setEditOpen(false)
      await load()
    } catch (e) {
      message.error(e instanceof Error ? e.message : '保存失败')
    } finally {
      setSubmitting(false)
    }
  }

  const handleNoteSubmit = async (values: InterviewNoteRequest) => {
    setSubmitting(true)
    try {
      if (editingNote) {
        await api.updateNote(appId, editingNote.id, values)
        message.success('笔记已更新')
      } else {
        await api.addNote(appId, values)
        message.success('笔记已添加')
      }
      setNoteOpen(false)
      await load()
    } catch (e) {
      message.error(e instanceof Error ? e.message : '保存失败')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteNote = (note: InterviewNote) => {
    confirm(
      async () => {
        try {
          await api.deleteNote(appId, note.id)
          message.success('笔记已删除')
          await load()
        } catch (e) {
          message.error(e instanceof Error ? e.message : '删除失败')
        }
      },
      { title: '删除面试笔记', content: `确定删除「${note.round ?? '未标注轮次'}」的笔记吗？` },
    )
  }

  if (loading || !detail) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
        <Spin size="large" />
      </div>
    )
  }

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/applications')}>
          返回列表
        </Button>
        <Button type="primary" icon={<EditOutlined />} onClick={() => setEditOpen(true)}>
          编辑记录
        </Button>
      </Space>

      <Card title={`${detail.company} · ${detail.position}`} style={{ marginBottom: 16 }}>
        <StatusFlow
          status={detail.status}
          statusDates={detail.statusDates}
          onChange={handleStatusChange}
          busy={busy}
        />
      </Card>

      <Card title="基本信息" style={{ marginBottom: 16 }}>
        <Descriptions
          column={2}
          items={[
            { key: 'company', label: '公司', children: detail.company },
            { key: 'position', label: '岗位', children: detail.position },
            { key: 'channel', label: '投递渠道', children: detail.channel || '-' },
            { key: 'city', label: '城市', children: detail.city || '-' },
            { key: 'salary', label: '薪资', children: detail.salary || '-' },
            { key: 'referrer', label: '内推人', children: detail.referrer || '-' },
            { key: 'created', label: '创建时间', children: formatDate(detail.createdAt) },
            { key: 'updated', label: '更新时间', children: formatDate(detail.updatedAt) },
            {
              key: 'url',
              label: '投递链接',
              children: detail.url ? (
                <a href={detail.url} target="_blank" rel="noreferrer">
                  {detail.url}
                </a>
              ) : (
                '-'
              ),
            },
            { key: 'notes', label: '备注', children: detail.notes || '-' },
          ]}
        />
      </Card>

      <Card
        title="面试笔记"
        extra={
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingNote(null)
              setNoteOpen(true)
            }}
          >
            新增笔记
          </Button>
        }
      >
        <InterviewNoteList
          notes={notes}
          loading={loading}
          onEdit={(note) => {
            setEditingNote(note)
            setNoteOpen(true)
          }}
          onDelete={handleDeleteNote}
        />
      </Card>

      <ApplicationFormModal
        open={editOpen}
        initial={detail}
        submitting={submitting}
        onCancel={() => setEditOpen(false)}
        onSubmit={handleEditSubmit}
      />
      <InterviewNoteFormModal
        open={noteOpen}
        initial={editingNote}
        submitting={submitting}
        onCancel={() => setNoteOpen(false)}
        onSubmit={handleNoteSubmit}
      />
    </div>
  )
}
