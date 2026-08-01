import { Button, Input, Select, Space } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { CHANNEL_OPTIONS } from '../../constants/options'
import { STATUS_LABEL, STATUS_ORDER } from '../../constants/status'

export interface FilterValues {
  keyword: string
  status: string[]
  channel: string | undefined
}

interface Props {
  value: FilterValues
  onChange: (next: FilterValues) => void
}

/** 投递列表筛选栏 */
export default function FilterBar({ value, onChange }: Props) {
  const hasFilter = value.keyword || value.status.length > 0 || value.channel

  return (
    <Space wrap style={{ marginBottom: 16 }}>
      <Input
        allowClear
        prefix={<SearchOutlined />}
        placeholder="搜索公司 / 岗位"
        value={value.keyword}
        onChange={(e) => onChange({ ...value, keyword: e.target.value })}
        style={{ width: 220 }}
      />
      <Select
        mode="multiple"
        allowClear
        placeholder="按状态筛选"
        value={value.status}
        onChange={(status) => onChange({ ...value, status })}
        options={STATUS_ORDER.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
        style={{ minWidth: 220 }}
        maxTagCount="responsive"
      />
      <Select
        allowClear
        placeholder="按渠道筛选"
        value={value.channel}
        onChange={(channel) => onChange({ ...value, channel })}
        options={CHANNEL_OPTIONS.map((c) => ({ value: c, label: c }))}
        style={{ width: 150 }}
      />
      {hasFilter && (
        <Button onClick={() => onChange({ keyword: '', status: [], channel: undefined })}>
          清除筛选
        </Button>
      )}
    </Space>
  )
}
