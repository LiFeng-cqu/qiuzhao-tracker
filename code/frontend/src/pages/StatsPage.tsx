import { useMemo } from 'react'
import { Card, Col, Row, Skeleton } from 'antd'
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  PercentageOutlined,
  RocketOutlined,
} from '@ant-design/icons'
import * as echarts from 'echarts/core'
import type { EChartsCoreOption } from 'echarts/core'
import FunnelChart from '../components/dashboard/FunnelChart'
import StatCard from '../components/dashboard/StatCard'
import StatusDonut from '../components/dashboard/StatusDonut'
import TrendChart from '../components/dashboard/TrendChart'
import PageHeader from '../components/common/PageHeader'
import EChart from '../components/charts/EChart'
import { getChartTheme, tooltipStyle } from '../utils/chartTheme'
import { useTheme } from '../context/ThemeContext'
import { useApplications } from '../hooks/useApplications'
import { useStats } from '../hooks/useStats'

/** 统计分析页：更详细的图表组合 */
export default function StatsPage() {
  const { summary, trend, loading } = useStats()
  const { applications } = useApplications()
  const { mode } = useTheme()
  const t = getChartTheme(mode)

  // 公司投递数 Top 10（横向条形图，渐变柱）
  const companyOption = useMemo<EChartsCoreOption>(() => {
    const counts = new Map<string, number>()
    applications.forEach((a) => counts.set(a.company, (counts.get(a.company) ?? 0) + 1))
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10)
    return {
      tooltip: {
        ...tooltipStyle(t),
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: t.splitColor } },
      },
      grid: { left: 20, right: 44, top: 10, bottom: 30, containLabel: true },
      xAxis: {
        type: 'value',
        minInterval: 1,
        axisLine: { show: false },
        axisLabel: { color: t.subTextColor, fontSize: 12 },
        splitLine: { lineStyle: { color: t.splitColor, type: 'dashed' } },
      },
      yAxis: {
        type: 'category',
        data: top.map(([name]) => name).reverse(),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.textColor, fontSize: 12, width: 100, overflow: 'truncate' },
      },
      series: [
        {
          name: '投递数',
          type: 'bar',
          barWidth: 18,
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: 'rgba(99, 102, 241, 0.45)' },
              { offset: 1, color: '#6366f1' },
            ]),
          },
          label: { show: true, position: 'right', color: t.textColor, fontSize: 12 },
          data: top.map(([, n]) => n).reverse(),
        },
      ],
    }
  }, [applications, t])

  return (
    <div>
      <PageHeader title="统计分析" subtitle="用数据复盘你的秋招" />

      {loading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <>
          <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
            <Col xs={12} lg={6}>
              <StatCard title="投递总数" value={summary?.total ?? 0} color="#6366f1" icon={<RocketOutlined />} />
            </Col>
            <Col xs={12} lg={6}>
              <StatCard title="进行中" value={summary?.inProgress ?? 0} color="#0ea5e9" icon={<ClockCircleOutlined />} />
            </Col>
            <Col xs={12} lg={6}>
              <StatCard title="Offer" value={summary?.offer ?? 0} color="#10b981" icon={<CheckCircleOutlined />} />
            </Col>
            <Col xs={12} lg={6}>
              <StatCard title="Offer 通过率" value={summary?.offerRate ?? 0} suffix="%" color="#8b5cf6" icon={<PercentageOutlined />} />
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
            <Col xs={24} lg={12}>
              <Card title="公司投递分布（Top 10）" size="small">
                <EChart option={companyOption} height={300} />
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="状态分布" size="small">
                <StatusDonut data={summary?.statusDistribution ?? []} />
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
            <Col xs={24}>
              <Card title="投递趋势（按周）" size="small">
                <TrendChart data={trend} />
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24}>
              <Card title="流程转化漏斗" size="small">
                <FunnelChart
                  statusDistribution={summary?.statusDistribution ?? []}
                  total={summary?.total ?? 0}
                />
              </Card>
            </Col>
          </Row>
        </>
      )}
    </div>
  )
}
