import { Button, Empty } from 'antd'

interface Props {
  description?: string
  onAction?: () => void
  actionText?: string
}

/** 空状态占位 */
export default function EmptyState({ description = '暂无数据', onAction, actionText = '新增' }: Props) {
  return (
    <Empty style={{ padding: '48px 0' }} description={description}>
      {onAction && (
        <Button type="primary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </Empty>
  )
}
