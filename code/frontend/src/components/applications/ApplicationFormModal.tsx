import { useEffect } from 'react'
import { Form, Input, Modal, Select } from 'antd'
import { CHANNEL_OPTIONS } from '../../constants/options'
import { STATUS_LABEL, STATUS_ORDER } from '../../constants/status'
import type { Application, ApplicationRequest } from '../../types'

interface Props {
  open: boolean
  /** 编辑时传入的记录；新建时为 null */
  initial: Application | null
  submitting: boolean
  onCancel: () => void
  onSubmit: (values: ApplicationRequest) => void
}

interface FormValues {
  company: string
  position: string
  channel?: string
  city?: string
  salary?: string
  referrer?: string
  url?: string
  status: string
  notes?: string
}

/** 投递记录 新增/编辑 表单弹窗 */
export default function ApplicationFormModal({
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
          company: initial.company,
          position: initial.position,
          channel: initial.channel ?? undefined,
          city: initial.city ?? undefined,
          salary: initial.salary ?? undefined,
          referrer: initial.referrer ?? undefined,
          url: initial.url ?? undefined,
          status: initial.status,
          notes: initial.notes ?? undefined,
        })
      } else {
        form.resetFields()
        form.setFieldsValue({ status: 'draft' })
      }
    }
  }, [open, initial, form])

  return (
    <Modal
      title={initial ? '编辑投递记录' : '新增投递'}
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
            company: values.company.trim(),
            position: values.position.trim(),
            channel: values.channel,
            city: values.city,
            salary: values.salary,
            referrer: values.referrer,
            url: values.url,
            status: values.status as Application['status'],
            notes: values.notes,
          })
        }
        style={{ marginTop: 8 }}
      >
        <Form.Item
          name="company"
          label="公司"
          rules={[{ required: true, message: '请输入公司名称' }]}
        >
          <Input placeholder="如：字节跳动" maxLength={100} />
        </Form.Item>
        <Form.Item
          name="position"
          label="岗位"
          rules={[{ required: true, message: '请输入岗位名称' }]}
        >
          <Input placeholder="如：后端开发工程师" maxLength={100} />
        </Form.Item>
        <Form.Item name="status" label="当前状态">
          <Select
            options={STATUS_ORDER.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
          />
        </Form.Item>
        <div style={{ display: 'flex', gap: 12 }}>
          <Form.Item name="channel" label="投递渠道" style={{ flex: 1 }}>
            <Select
              placeholder="选择渠道"
              options={CHANNEL_OPTIONS.map((c) => ({ value: c, label: c }))}
              allowClear
              showSearch
            />
          </Form.Item>
          <Form.Item name="city" label="城市" style={{ flex: 1 }}>
            <Input placeholder="如：北京" maxLength={50} />
          </Form.Item>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Form.Item name="salary" label="薪资" style={{ flex: 1 }}>
            <Input placeholder="如：25k×15" maxLength={50} />
          </Form.Item>
          <Form.Item name="referrer" label="内推人" style={{ flex: 1 }}>
            <Input placeholder="内推人姓名" maxLength={50} />
          </Form.Item>
        </div>
        <Form.Item name="url" label="投递链接">
          <Input placeholder="https://" maxLength={500} />
        </Form.Item>
        <Form.Item name="notes" label="备注">
          <Input.TextArea placeholder="补充说明，如内推码、投递邮箱等" rows={3} maxLength={2000} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
