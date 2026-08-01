import { Button, Descriptions, Select, Space, Steps } from 'antd'
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  RightOutlined,
} from '@ant-design/icons'
import {
  MAIN_CHAIN,
  NEXT_STATUS_MAP,
  STATUS_COLOR,
  STATUS_LABEL,
  STATUS_ORDER,
  TERMINAL_STATUSES,
} from '../../constants/status'
import { formatDate } from '../../utils/date'
import StatusBadge from '../layout/StatusBadge'
import type { ApplicationStatus } from '../../types'

interface Props {
  status: ApplicationStatus
  statusDates: Record<string, string>
  onChange: (status: ApplicationStatus) => void
  busy?: boolean
}

/** 状态流转：主链步骤条 + 推荐下一步 + 直接切换 */
export default function StatusFlow({ status, statusDates, onChange, busy }: Props) {
  const currentIndex = MAIN_CHAIN.indexOf(status)
  const isTerminal = TERMINAL_STATUSES.includes(status)
  const nextSteps = NEXT_STATUS_MAP[status] ?? []

  return (
    <div>
      <Steps
        size="small"
        current={currentIndex >= 0 ? currentIndex : MAIN_CHAIN.length}
        items={MAIN_CHAIN.map((s) => ({
          title: STATUS_LABEL[s],
          status: isTerminal ? 'finish' : undefined,
        }))}
        style={{ marginBottom: 16 }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <Descriptions
          column={2}
          size="small"
          items={[
            { key: 'status', label: '当前状态', children: <StatusBadge status={status} /> },
            {
              key: 'date',
              label: '到达日期',
              children: formatDate(statusDates[status]) ,
            },
          ]}
        />
        <Space wrap>
          {!isTerminal && (
            <>
              {nextSteps.map((s) => (
                <Button
                  key={s}
                  type="primary"
                  size="small"
                  icon={<RightOutlined />}
                  loading={busy}
                  onClick={() => onChange(s)}
                >
                  推进到{STATUS_LABEL[s]}
                </Button>
              ))}
              <Button
                size="small"
                icon={<CheckCircleOutlined />}
                style={{ color: STATUS_COLOR.offer, borderColor: STATUS_COLOR.offer }}
                loading={busy}
                onClick={() => onChange('offer')}
              >
                标记 Offer
              </Button>
              <Button
                size="small"
                danger
                icon={<CloseCircleOutlined />}
                loading={busy}
                onClick={() => onChange('rejected')}
              >
                标记已拒绝
              </Button>
            </>
          )}
          <Select<ApplicationStatus>
            size="small"
            style={{ minWidth: 120 }}
            placeholder="直接切换"
            onChange={(s) => s && onChange(s)}
            options={STATUS_ORDER.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
          />
        </Space>
      </div>
    </div>
  )
}
