import { useEffect } from 'react'
import { DatePicker, Form, Input, Modal, Rate, Select } from 'antd'
import { ROUND_OPTIONS } from '../../constants/options'
import type { InterviewNote, InterviewNoteRequest } from '../../types'
import dayjs from 'dayjs'

interface Props {
  open: boolean
  /** 编辑时传入的笔记；新增时为 null */
  initial: InterviewNote | null
  submitting: boolean
  onCancel: () => void
  onSubmit: (values: InterviewNoteRequest) => void
}

interface FormValues {
  round?: string
  noteDate?: dayjs.Dayjs
  content?: string
  questions?: string
  selfRating?: number
}

/** 面试笔记 新增/编辑 表单弹窗 */
export default function InterviewNoteFormModal({
  open,
  initial,
  submitting,
  onCancel,
  onSubmit,
}: Props) {
  const [form] = Form.useForm<FormValues>()

  useEffect(() => {
    if (open) {
      if (initial) {
        form.setFieldsValue({
          round: initial.round ?? undefined,
          noteDate: initial.noteDate ? dayjs(initial.noteDate) : undefined,
          content: initial.content ?? undefined,
          questions: initial.questions ?? undefined,
          selfRating: initial.selfRating ?? undefined,
        })
      } else {
        form.resetFields()
      }
    }
  }, [open, initial, form])

  return (
    <Modal
      title={initial ? '编辑面试笔记' : '新增面试笔记'}
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={submitting}
      okText="保存"
      cancelText="取消"
      destroyOnHidden
      width={640}
      centered
    >
      <Form<FormValues>
        form={form}
        layout="vertical"
        onFinish={(values) =>
          onSubmit({
            round: values.round,
            noteDate: values.noteDate ? values.noteDate.format('YYYY-MM-DD') : null,
            content: values.content,
            questions: values.questions,
            selfRating: values.selfRating,
          })
        }
        style={{ marginTop: 8 }}
      >
        <div style={{ display: 'flex', gap: 12 }}>
          <Form.Item name="round" label="轮次" style={{ flex: 1 }}>
            <Select
              placeholder="选择轮次"
              options={ROUND_OPTIONS.map((r) => ({ value: r, label: r }))}
              allowClear
              showSearch
            />
          </Form.Item>
          <Form.Item name="noteDate" label="面试日期" style={{ flex: 1 }}>
            <DatePicker style={{ width: '100%' }} placeholder="选择日期" />
          </Form.Item>
        </div>
        <Form.Item name="selfRating" label="自评">
          <Rate allowHalf />
        </Form.Item>
        <Form.Item name="content" label="复盘内容">
          <Input.TextArea placeholder="面试流程、表现、收获等" rows={4} maxLength={5000} />
        </Form.Item>
        <Form.Item name="questions" label="问题记录（每行一个问题）">
          <Input.TextArea placeholder={'如：\n1. volatile 的原理\n2. Redis 持久化方式'} rows={4} maxLength={5000} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
