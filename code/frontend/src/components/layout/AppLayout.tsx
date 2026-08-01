import { Layout, Menu } from 'antd'
import {
  BarChartOutlined,
  DashboardOutlined,
  SettingOutlined,
  TableOutlined,
} from '@ant-design/icons'
import { Outlet, useLocation, useNavigate } from 'react-router'

const NAV_ITEMS = [
  { key: '/', label: '看板', icon: <DashboardOutlined /> },
  { key: '/applications', label: '投递列表', icon: <TableOutlined /> },
  { key: '/stats', label: '统计分析', icon: <BarChartOutlined /> },
  { key: '/settings', label: '设置', icon: <SettingOutlined /> },
]

/** 全局布局：顶栏导航 + 内容区 + 页脚 */
export default function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()

  // 详情页（/applications/:id）时高亮「投递列表」
  const selected =
    NAV_ITEMS.find((it) => location.pathname.startsWith(it.key) && it.key !== '/')?.key ??
    (location.pathname === '/' ? '/' : '/applications')

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout.Header
        style={{
          display: 'flex',
          alignItems: 'center',
          paddingInline: 24,
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            color: '#fff',
            fontSize: 18,
            fontWeight: 600,
            marginRight: 32,
            whiteSpace: 'nowrap',
          }}
        >
          🎯 秋招投递追踪
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[selected]}
          items={NAV_ITEMS}
          onClick={({ key }) => navigate(key)}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Layout.Header>
      <Layout.Content style={{ padding: 24, maxWidth: 1200, width: '100%', margin: '0 auto' }}>
        <Outlet />
      </Layout.Content>
      <Layout.Footer style={{ textAlign: 'center', color: '#999', padding: 16 }}>
        秋招投递追踪系统 · 个人项目
      </Layout.Footer>
    </Layout>
  )
}
