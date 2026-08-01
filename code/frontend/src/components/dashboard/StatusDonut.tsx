import type { EChartsCoreOption } from 'echarts/core'
import { STATUS_COLOR, STATUS_LABEL } from '../../constants/status'
import EChart from '../charts/EChart'
import type { StatusCount } from '../../types'

interface Props {
  data: StatusCount[]
  height?: number
}

/** 状态分布环形图 */
export default function StatusDonut({ data, height }: Props) {
  const hasData = data.length > 0
  const option: EChartsCoreOption = {
    tooltip: { trigger: 'item', formatter: '{b}: {c} 条 ({d}%)' },
    legend: {
      bottom: 0,
      type: 'scroll',
      formatter: (name: string) => name,
    },
    series: hasData
      ? [
          {
            type: 'pie',
            radius: ['45%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: true,
            itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
            label: { show: false },
            emphasis: { label: { show: true, fontWeight: 'bold' } },
            data: data
              .filter((d) => d.count > 0)
              .map((d) => ({
                name: STATUS_LABEL[d.status as keyof typeof STATUS_LABEL] ?? d.status,
                value: d.count,
                itemStyle: { color: STATUS_COLOR[d.status as keyof typeof STATUS_COLOR] },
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
