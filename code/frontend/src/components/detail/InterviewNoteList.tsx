import { Button, Divider, Empty, Rate, Space, Tag, Typography } from 'antd'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { formatDate } from '../../utils/date'
import { ROUND_COLOR } from '../../constants/options'
import type { InterviewNote } from '../../types'

interface Props {
  notes: InterviewNote[]
  loading: boolean
  onEdit: (note: InterviewNote) => void
  onDelete: (note: InterviewNote) => void
}

/** 面试笔记列表（按时间倒序） */
export default function InterviewNoteList({ notes, loading, onEdit, onDelete }: Props) {
  if (!loading && notes.length === 0) {
    return <Empty description="还没有面试笔记，点击「新增笔记」记录第一轮面试" style={{ padding: 24 }} />
  }

  return (
    <div>
      {notes.map((note, index) => (
        <div key={note.id}>
          {index > 0 && <Divider style={{ margin: '12px 0' }} />}
          <div
            className="hover-row"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 12,
              padding: '8px 10px',
              margin: '0 -10px',
              borderRadius: 10,
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <Space size={8} wrap style={{ marginBottom: 4 }}>
                <Tag
                  color={note.round ? ROUND_COLOR[note.round] ?? '#6366f1' : '#94a3b8'}
                  style={{ borderRadius: 6 }}
                >
                  {note.round ?? '未标注轮次'}
                </Tag>
                <Typography.Text type="secondary">{formatDate(note.noteDate)}</Typography.Text>
                {note.selfRating != null && (
                  <Rate disabled defaultValue={note.selfRating} style={{ fontSize: 12 }} />
                )}
              </Space>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
                {note.content && (
                  <Typography.Paragraph style={{ marginBottom: 0 }}>{note.content}</Typography.Paragraph>
                )}
                {note.questions && (
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    <Typography.Text strong style={{ display: 'block', marginBottom: 4 }}>
                      问题记录
                    </Typography.Text>
                    {note.questions
                      .split('\n')
                      .map((q) => q.trim())
                      .filter(Boolean)
                      .map((q, i) => (
                        <div key={i} style={{ marginLeft: 8 }}>
                          · {q}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
            <Space direction="vertical" size="small" style={{ flexShrink: 0 }}>
              <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(note)}>
                编辑
              </Button>
              <Button type="link" size="small" danger icon={<DeleteOutlined />} onClick={() => onDelete(note)}>
                删除
              </Button>
            </Space>
          </div>
        </div>
      ))}
    </div>
  )
}
