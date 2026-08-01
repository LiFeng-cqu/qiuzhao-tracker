import { Button } from 'antd'
import { InboxOutlined } from '@ant-design/icons'

interface Props {
  description?: string
  onAction?: () => void
  actionText?: string
}

/** 空状态占位：主题化图标 + 文案 + 可选操作按钮 */
export default function EmptyState({ description = '暂无数据', onAction, actionText = '新增' }: Props) {
  return (
    <div style={{ textAlign: 'center', padding: '48px 16px' }}>
      <div style={{ fontSize: 48, color: 'var(--primary)', opacity: 0.35, marginBottom: 12 }}>
        <InboxOutlined />
      </div>
      <div style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: onAction ? 16 : 0 }}>
        {description}
      </div>
      {onAction && (
        <Button type="primary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  )
}
