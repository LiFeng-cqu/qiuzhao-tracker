import { Button, Layout, Menu } from 'antd'
import {
  BarChartOutlined,
  DashboardOutlined,
  MoonOutlined,
  SettingOutlined,
  SunOutlined,
  TableOutlined,
} from '@ant-design/icons'
import { Outlet, useLocation, useNavigate } from 'react-router'
import { useTheme } from '../../context/ThemeContext'

const NAV_ITEMS = [
  { key: '/', label: '看板', icon: <DashboardOutlined /> },
  { key: '/applications', label: '投递列表', icon: <TableOutlined /> },
  { key: '/stats', label: '统计分析', icon: <BarChartOutlined /> },
  { key: '/settings', label: '设置', icon: <SettingOutlined /> },
]

/** 全局布局：毛玻璃吸顶顶栏 + 内容区 + 页脚 */
export default function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { mode, toggle } = useTheme()
  const dark = mode === 'dark'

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
          // 毛玻璃：半透明背景 + 模糊 + 底部细边框
          backdropFilter: 'blur(14px) saturate(160%)',
          WebkitBackdropFilter: 'blur(14px) saturate(160%)',
          background: dark ? 'rgba(13, 15, 23, 0.72)' : 'rgba(255, 255, 255, 0.72)',
          borderBottom: '1px solid var(--border)',
          boxShadow: '0 1px 8px rgba(16, 24, 40, 0.06)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginRight: 32,
            whiteSpace: 'nowrap',
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              boxShadow: '0 2px 8px rgba(99, 102, 241, 0.4)',
            }}
          >
            🎯
          </div>
          <span
            style={{
              fontSize: 17,
              fontWeight: 700,
              color: 'var(--text)',
              letterSpacing: '0.3px',
            }}
          >
            秋招投递追踪
          </span>
        </div>
        <Menu
          theme={dark ? 'dark' : 'light'}
          mode="horizontal"
          selectedKeys={[selected]}
          items={NAV_ITEMS}
          onClick={({ key }) => navigate(key)}
          style={{ flex: 1, minWidth: 0, background: 'transparent', borderBottom: 'none' }}
        />
        <Button
          type="text"
          aria-label={dark ? '切换到浅色模式' : '切换到深色模式'}
          icon={dark ? <SunOutlined /> : <MoonOutlined />}
          onClick={toggle}
          style={{ borderRadius: 10, color: 'var(--text)' }}
        />
      </Layout.Header>
      <Layout.Content style={{ padding: 24, maxWidth: 1200, width: '100%', margin: '0 auto' }}>
        <Outlet />
      </Layout.Content>
      <Layout.Footer
        style={{
          textAlign: 'center',
          color: 'var(--text-secondary)',
          padding: 16,
          background: 'transparent',
          fontSize: 13,
        }}
      >
        秋招投递追踪系统 · 个人项目
      </Layout.Footer>
    </Layout>
  )
}
