import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App as AntdApp, ConfigProvider, theme as antdTheme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { HashRouter } from 'react-router'
import App from './App.tsx'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import './styles/global.css'

/** 根组件：主题 + 中文语言包 + 路由 */
function Root() {
  const { mode } = useTheme()
  const dark = mode === 'dark'
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: dark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          // 品牌主色：Indigo（深色模式提亮）
          colorPrimary: dark ? '#818cf8' : '#6366f1',
          colorInfo: dark ? '#818cf8' : '#6366f1',
          colorLink: dark ? '#818cf8' : '#6366f1',
          colorBgLayout: dark ? '#0d0f17' : '#f5f6fa',
          colorBgContainer: dark ? '#151827' : '#ffffff',
          borderRadius: 10,
          fontSize: 14,
        },
        components: {
          Card: { borderRadiusLG: 16, headerFontSize: 15 },
          Layout: { headerBg: 'transparent', headerHeight: 64 },
          Table: {
            headerBg: dark ? '#1a1e31' : '#f7f8fc',
            headerColor: dark ? '#99a2b8' : '#667085',
            rowHoverBg: dark ? 'rgba(129, 140, 248, 0.06)' : 'rgba(99, 102, 241, 0.04)',
            borderColor: dark ? '#272c40' : '#e7e9f2',
            cellPaddingBlock: 12,
          },
          Menu: {
            itemSelectedColor: dark ? '#818cf8' : '#6366f1',
            horizontalItemSelectedColor: dark ? '#818cf8' : '#6366f1',
            itemHoverBg: dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(99, 102, 241, 0.06)',
            itemBorderRadius: 8,
          },
          Modal: { borderRadiusLG: 16 },
          Segmented: { itemSelectedBg: '#ffffff' },
        },
      }}
    >
      <AntdApp>
        <HashRouter>
          <App />
        </HashRouter>
      </AntdApp>
    </ConfigProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <Root />
    </ThemeProvider>
  </StrictMode>,
)
