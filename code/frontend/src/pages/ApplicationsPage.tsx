import { useMemo, useState } from 'react'
import { Button, Card, message } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router'
import { api } from '../api/client'
import ApplicationFormModal from '../components/applications/ApplicationFormModal'
import ApplicationTable from '../components/applications/ApplicationTable'
import EmptyState from '../components/common/EmptyState'
import PageHeader from '../components/common/PageHeader'
import { useConfirm } from '../components/common/ConfirmModal'
import FilterBar from '../components/layout/FilterBar'
import type { FilterValues } from '../components/layout/FilterBar'
import { useApplications } from '../hooks/useApplications'
import type { Application, ApplicationRequest } from '../types'

/** 投递列表页：筛选 + 表格 + 新增/编辑 */
export default function ApplicationsPage() {
  const { applications, loading, refresh } = useApplications()
  const navigate = useNavigate()
  const confirm = useConfirm()

  const [filters, setFilters] = useState<FilterValues>({ keyword: '', status: [], channel: undefined })
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Application | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // 客户端筛选（个人项目数据量小）
  const filtered = useMemo(() => {
    const kw = filters.keyword.trim().toLowerCase()
    return applications.filter((a) => {
      if (kw && !a.company.toLowerCase().includes(kw) && !a.position.toLowerCase().includes(kw)) {
        return false
      }
      if (filters.status.length > 0 && !filters.status.includes(a.status)) return false
      if (filters.channel && a.channel !== filters.channel) return false
      return true
    })
  }, [applications, filters])

  const handleSubmit = async (values: ApplicationRequest) => {
    setSubmitting(true)
    try {
      if (editing) {
        await api.updateApplication(editing.id, values)
        message.success('更新成功')
      } else {
        await api.createApplication(values)
        message.success('新增成功')
      }
      setModalOpen(false)
      await refresh()
    } catch (e) {
      message.error(e instanceof Error ? e.message : '保存失败')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = (app: Application) => {
    confirm(
      async () => {
        try {
          await api.deleteApplication(app.id)
          message.success('已删除')
          await refresh()
        } catch (e) {
          message.error(e instanceof Error ? e.message : '删除失败')
        }
      },
      { title: '删除投递记录', content: `确定删除「${app.company} - ${app.position}」吗？其面试笔记也会一并删除。` },
    )
  }

  return (
    <div>
      <PageHeader
        title="投递列表"
        subtitle={`共 ${applications.length} 条记录`}
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditing(null)
              setModalOpen(true)
            }}
          >
            新增投递
          </Button>
        }
      />
      <Card>
        <FilterBar value={filters} onChange={setFilters} />
        {filtered.length === 0 && !loading ? (
          <EmptyState
            description={applications.length === 0 ? '还没有投递记录，点击右上角新增吧' : '没有符合筛选条件的记录'}
            onAction={
              applications.length === 0
                ? () => {
                    setEditing(null)
                    setModalOpen(true)
                  }
                : undefined
            }
            actionText="新增投递"
          />
        ) : (
          <ApplicationTable
            applications={filtered}
            loading={loading}
            onView={(app) => navigate(`/applications/${app.id}`)}
            onEdit={(app) => {
              setEditing(app)
              setModalOpen(true)
            }}
            onDelete={handleDelete}
          />
        )}
      </Card>
      <ApplicationFormModal
        open={modalOpen}
        initial={editing}
        submitting={submitting}
        onCancel={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
