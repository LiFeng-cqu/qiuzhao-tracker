import { Tag } from 'antd'
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  FileDoneOutlined,
  RocketOutlined,
} from '@ant-design/icons'
import { STATUS_COLOR, STATUS_LABEL } from '../../constants/status'
import type { ApplicationStatus } from '../../types'

const STATUS_ICON: Partial<Record<ApplicationStatus, React.ReactNode>> = {
  draft: <ClockCircleOutlined />,
  applied: <RocketOutlined />,
  offer: <CheckCircleOutlined />,
  rejected: <CloseCircleOutlined />,
  closed: <FileDoneOutlined />,
}

interface Props {
  status: ApplicationStatus
  size?: 'default' | 'small'
}

/**
 * 状态徽章：颜色 + 图标 + 文案三件套，颜色不单独表意
 */
export default function StatusBadge({ status, size = 'default' }: Props) {
  return (
    <Tag
      color={STATUS_COLOR[status]}
      icon={STATUS_ICON[status]}
      style={{ marginInlineEnd: 0 }}
      className={size === 'small' ? 'ant-tag-sm' : ''}
    >
      {STATUS_LABEL[status] ?? status}
    </Tag>
  )
}
