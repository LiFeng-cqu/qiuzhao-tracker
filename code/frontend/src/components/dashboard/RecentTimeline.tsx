import { Divider, Empty, Tag, Typography } from 'antd'
import { useNavigate } from 'react-router'
import { formatDate } from '../../utils/date'
import { STATUS_LABEL } from '../../constants/status'
import type { Application } from '../../types'

interface Props {
  applications: Application[]
}

/** 最近动态：按更新时间排序的最近 10 条记录 */
export default function RecentTimeline({ applications }: Props) {
  const navigate = useNavigate()
  const recent = [...applications]
    .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
    .slice(0, 10)

  if (recent.length === 0) {
    return <Empty description="暂无动态" style={{ padding: 24 }} />
  }

  return (
    <div>
      {recent.map((app, index) => (
        <div key={app.id}>
          {index > 0 && <Divider style={{ margin: '8px 0' }} />}
          <div
            onClick={() => navigate(`/applications/${app.id}`)}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              padding: '4px 0',
              cursor: 'pointer',
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <Typography.Text strong>{app.company}</Typography.Text>
              <Typography.Text type="secondary" style={{ fontWeight: 400, marginLeft: 8 }}>
                {app.position}
              </Typography.Text>
              <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.45)' }}>
                {formatDate(app.updatedAt)}
              </div>
            </div>
            <Tag color="blue" style={{ flexShrink: 0 }}>
              {STATUS_LABEL[app.status] ?? app.status}
            </Tag>
          </div>
        </div>
      ))}
    </div>
  )
}
