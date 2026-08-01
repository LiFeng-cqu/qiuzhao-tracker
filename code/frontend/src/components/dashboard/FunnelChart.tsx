import type { EChartsCoreOption } from 'echarts/core'
import EChart from '../charts/EChart'
import type { StatusCount } from '../../types'

interface Props {
  statusDistribution: StatusCount[]
  total: number
  height?: number
}

const STAGE_NAMES = ['投递', '笔试', '面试', 'Offer']

/**
 * 转化漏斗：投递 → 笔试 → 面试 → Offer。
 * 用当前各状态的人数近似「至少到达该阶段」的数量。
 */
export default function FunnelChart({ statusDistribution, total, height }: Props) {
  const count = (statuses: string[]) =>
    statusDistribution.filter((d) => statuses.includes(d.status)).reduce((s, d) => s + d.count, 0)

  const stages = [
    total, // 投递 = 全部
    count(['written_test', 'one_screen', 'second_screen', 'third_screen', 'hr', 'offer']),
    count(['one_screen', 'second_screen', 'third_screen', 'hr', 'offer']),
    count(['offer']),
  ]

  const hasData = total > 0
  const option: EChartsCoreOption = {
    tooltip: { trigger: 'item', formatter: '{b}: {c} 条 ({d}%)' },
    legend: { bottom: 0 },
    series: hasData
      ? [
          {
            name: '转化漏斗',
            type: 'funnel',
            left: '8%',
            top: 20,
            bottom: 50,
            width: '84%',
            minSize: '12%',
            maxSize: '100%',
            sort: 'none',
            gap: 4,
            label: { show: true, position: 'inside', formatter: '{b}\n{c}' },
            itemStyle: { borderColor: '#fff', borderWidth: 1 },
            data: stages.map((value, i) => ({
              name: STAGE_NAMES[i],
              value,
              itemStyle: { color: ['#1677ff', '#13c2c2', '#722ed1', '#0ca30c'][i] },
            })),
          },
        ]
      : [],
    graphic: !hasData
      ? [
          {
            type: 'text',
            left: 'center',
            top: 'middle',
            style: { text: '暂无数据', fill: '#999', fontSize: 14 },
          },
        ]
      : [],
  }
  return <EChart option={option} height={height ?? 300} />
}
