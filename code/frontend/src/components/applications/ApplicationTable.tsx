import { Button, Space, Table, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { formatDate } from '../../utils/date'
import StatusBadge from '../layout/StatusBadge'
import type { Application } from '../../types'

interface Props {
  applications: Application[]
  loading: boolean
  onView: (app: Application) => void
  onEdit: (app: Application) => void
  onDelete: (app: Application) => void
}

/** 投递列表主表格 */
export default function ApplicationTable({
  applications,
  loading,
  onView,
  onEdit,
  onDelete,
}: Props) {
  const columns: ColumnsType<Application> = [
    {
      title: '公司',
      dataIndex: 'company',
      width: 180,
      render: (_, app) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 8,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              fontWeight: 700,
              color: '#fff',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            }}
          >
            {app.company.slice(0, 1)}
          </div>
          <Typography.Link onClick={() => onView(app)} style={{ fontWeight: 500 }}>
            {app.company}
          </Typography.Link>
        </div>
      ),
    },
    {
      title: '岗位',
      dataIndex: 'position',
      width: 200,
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (status: Application['status']) => <StatusBadge status={status} size="small" />,
    },
    {
      title: '城市',
      dataIndex: 'city',
      width: 90,
      render: (v: string | null) => v || '-',
    },
    {
      title: '渠道',
      dataIndex: 'channel',
      width: 110,
      render: (v: string | null) => v || '-',
    },
    {
      title: '薪资',
      dataIndex: 'salary',
      width: 100,
      render: (v: string | null) => v || '-',
    },
    {
      title: '投递日期',
      dataIndex: 'createdAt',
      width: 110,
      render: (v: string) => formatDate(v),
    },
    {
      title: '操作',
      key: 'actions',
      width: 150,
      fixed: 'right',
      render: (_, app) => (
        <Space size="small" onClick={(e) => e.stopPropagation()}>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(app)}>
            编辑
          </Button>
          <Button
            type="link"
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(app)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <Table<Application>
      rowKey="id"
      columns={columns}
      dataSource={applications}
      loading={loading}
      pagination={{ pageSize: 15, showSizeChanger: true, showTotal: (t) => `共 ${t} 条` }}
      scroll={{ x: 1100 }}
      onRow={(app) => ({
        onClick: () => onView(app),
        style: { cursor: 'pointer' },
      })}
    />
  )
}
