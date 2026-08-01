import { App } from 'antd'

interface Props {
  title?: string
  content?: string
  onConfirm: () => Promise<void> | void
}

/**
 * 二次确认删除等危险操作
 * 用法：在事件回调里调用 const { modal } = App.useApp(); showConfirm(...)
 */
export function useConfirm() {
  const { modal } = App.useApp()
  return (onConfirm: () => Promise<void> | void, opts?: Omit<Props, 'onConfirm'>) => {
    modal.confirm({
      title: opts?.title ?? '确认操作',
      content: opts?.content ?? '该操作不可恢复，确定继续吗？',
      okText: '确认',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => onConfirm(),
    })
  }
}
