import { Card } from 'antd'

interface Props {
  title: string
  value: number | string
  suffix?: string
  color?: string
  icon?: React.ReactNode
}

/** KPI 数字卡片：图标圆角底 + 大数字 + 主题化卡片表面 */
export default function StatCard({ title, value, suffix, color = '#6366f1', icon }: Props) {
  return (
    <Card
      size="small"
      style={{
        borderRadius: 14,
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border)',
        overflow: 'hidden',
      }}
      styles={{ body: { padding: 16 } }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6 }}>{title}</div>
          <div style={{ fontSize: 26, fontWeight: 700, color, lineHeight: 1.1 }}>
            {value}
            {suffix && (
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  marginLeft: 2,
                }}
              >
                {suffix}
              </span>
            )}
          </div>
        </div>
        {icon && (
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
              color,
              background: `${color}1A`, // 10% 透明度底色
            }}
          >
            {icon}
          </div>
        )}
      </div>
    </Card>
  )
}
