import { Space, Typography } from 'antd'

interface Props {
  title: string
  subtitle?: string
  extra?: React.ReactNode
}

/** 页面标题区：大标题 + 副标题 + 操作区 */
export default function PageHeader({ title, subtitle, extra }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        flexWrap: 'wrap',
        gap: 12,
      }}
    >
      <div>
        <Typography.Title level={3} style={{ margin: 0, fontSize: 22 }}>
          {title}
        </Typography.Title>
        {subtitle && (
          <Typography.Text type="secondary" style={{ display: 'block', marginTop: 4 }}>
            {subtitle}
          </Typography.Text>
        )}
      </div>
      {extra && <Space>{extra}</Space>}
    </div>
  )
}
