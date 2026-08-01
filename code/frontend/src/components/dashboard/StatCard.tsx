import { Card, Statistic } from 'antd'

interface Props {
  title: string
  value: number | string
  suffix?: string
  color?: string
  icon?: React.ReactNode
}

/** KPI 数字卡片 */
export default function StatCard({ title, value, suffix, color, icon }: Props) {
  return (
    <Card size="small">
      <Statistic
        title={title}
        value={value}
        suffix={suffix}
        styles={{ content: { color, fontWeight: 600 } }}
        prefix={icon}
      />
    </Card>
  )
}
