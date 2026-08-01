// echarts 中文 locale 是未带类型的 UMD 数据模块，补充类型声明
declare module 'echarts/i18n/langZH-obj' {
  const locale: Record<string, unknown>
  export default locale
}
