import { Card, Col, Row, Skeleton } from 'antd'
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  PercentageOutlined,
  RocketOutlined,
} from '@ant-design/icons'
import FunnelChart from '../components/dashboard/FunnelChart'
import RecentTimeline from '../components/dashboard/RecentTimeline'
import StatCard from '../components/dashboard/StatCard'
import StatusDonut from '../components/dashboard/StatusDonut'
import TrendChart from '../components/dashboard/TrendChart'
import PageHeader from '../components/common/PageHeader'
import { useApplications } from '../hooks/useApplications'
import { useStats } from '../hooks/useStats'

/** 看板页：KPI + 图表 + 最近动态 */
export default function DashboardPage() {
  const { summary, trend, loading } = useStats()
  const { applications } = useApplications()

  return (
    <div>
      <PageHeader title="看板" subtitle="秋招投递整体概况" />

      {loading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <>
          <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
            <Col xs={12} sm={12} md={8} lg={4}>
              <StatCard title="投递总数" value={summary?.total ?? 0} color="#6366f1" icon={<RocketOutlined />} />
            </Col>
            <Col xs={12} sm={12} md={8} lg={4}>
              <StatCard title="进行中" value={summary?.inProgress ?? 0} color="#0ea5e9" icon={<ClockCircleOutlined />} />
            </Col>
            <Col xs={12} sm={12} md={8} lg={4}>
              <StatCard title="Offer" value={summary?.offer ?? 0} color="#10b981" icon={<CheckCircleOutlined />} />
            </Col>
            <Col xs={12} sm={12} md={8} lg={4}>
              <StatCard title="已拒绝" value={summary?.rejected ?? 0} color="#ef4444" icon={<CloseCircleOutlined />} />
            </Col>
            <Col xs={24} sm={24} md={8} lg={8}>
              <StatCard title="Offer 通过率" value={summary?.offerRate ?? 0} suffix="%" color="#8b5cf6" icon={<PercentageOutlined />} />
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
            <Col xs={24} lg={12}>
              <Card title="状态分布" size="small">
                <StatusDonut data={summary?.statusDistribution ?? []} />
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="投递趋势（按周）" size="small">
                <TrendChart data={trend} />
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24} lg={12}>
              <Card title="流程转化漏斗" size="small">
                <FunnelChart
                  statusDistribution={summary?.statusDistribution ?? []}
                  total={summary?.total ?? 0}
                />
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="最近动态" size="small">
                <RecentTimeline applications={applications} />
              </Card>
            </Col>
          </Row>
        </>
      )}
    </div>
  )
}
