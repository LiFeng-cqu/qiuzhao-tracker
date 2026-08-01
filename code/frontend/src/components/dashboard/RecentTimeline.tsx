import { Divider, Empty, Typography } from 'antd'
import { useNavigate } from 'react-router'
import { formatDate } from '../../utils/date'
import StatusBadge from '../layout/StatusBadge'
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
          {index > 0 && <Divider style={{ margin: '10px 0' }} />}
          <div
            className="hover-row"
            onClick={() => navigate(`/applications/${app.id}`)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 10px',
              margin: '0 -10px',
              borderRadius: 10,
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                fontWeight: 700,
                color: '#fff',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              }}
            >
              {app.company.slice(0, 1)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <Typography.Text strong style={{ fontSize: 14 }}>
                  {app.company}
                </Typography.Text>
                <Typography.Text type="secondary" style={{ fontSize: 13 }}>
                  {app.position}
                </Typography.Text>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                {formatDate(app.updatedAt)}
              </div>
            </div>
            <StatusBadge status={app.status} size="small" />
          </div>
        </div>
      ))}
    </div>
  )
}
