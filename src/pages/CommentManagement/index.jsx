import { useState, useEffect } from 'react'
import {
  Table,
  Button,
  Input,
  Select,
  Space,
  Tag,
  Modal,
  Form,
  message,
  Popconfirm,
  Card,
  Row,
  Col,
  Avatar,
  Descriptions
} from 'antd'
import {
  SearchOutlined,
  EyeOutlined,
  DeleteOutlined,
  StopOutlined,
  CheckCircleOutlined
} from '@ant-design/icons'
import { getCommentList, getCommentDetail, updateCommentStatus, deleteComment } from '@/api/comment'

const statusMap = {
  active: { text: '正常', color: 'green' },
  hidden: { text: '已隐藏', color: 'orange' },
  deleted: { text: '已删除', color: 'red' }
}

const CommentManagement = () => {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10
  })
  const [searchParams, setSearchParams] = useState({})
  const [detailVisible, setDetailVisible] = useState(false)
  const [currentComment, setCurrentComment] = useState(null)

  useEffect(() => {
    fetchComments()
  }, [pagination, searchParams])

  const fetchComments = async () => {
    setLoading(true)
    try {
      const params = {
        page: pagination.current,
        pageSize: pagination.pageSize,
        ...searchParams
      }
      const res = await getCommentList(params)
      setData(res.data.list)
      setTotal(res.data.total)
    } catch (error) {
      console.error('获取评论列表失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (values) => {
    setSearchParams(values)
    setPagination(prev => ({ ...prev, current: 1 }))
  }

  const handleReset = () => {
    setSearchParams({})
    setPagination(prev => ({ ...prev, current: 1 }))
  }

  const handleView = async (record) => {
    setLoading(true)
    try {
      const res = await getCommentDetail(record.id)
      setCurrentComment(res.data)
      setDetailVisible(true)
    } catch (error) {
      console.error('获取评论详情失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleHide = async (record) => {
    try {
      await updateCommentStatus(record.id, 'hidden')
      message.success('已隐藏该评论')
      fetchComments()
    } catch (error) {
      console.error('操作失败:', error)
    }
  }

  const handleShow = async (record) => {
    try {
      await updateCommentStatus(record.id, 'active')
      message.success('已恢复该评论')
      fetchComments()
    } catch (error) {
      console.error('操作失败:', error)
    }
  }

  const handleDelete = async (record) => {
    try {
      await deleteComment(record.id)
      message.success('删除成功')
      fetchComments()
    } catch (error) {
      console.error('删除失败:', error)
    }
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80
    },
    {
      title: '用户',
      dataIndex: 'userName',
      key: 'userName',
      width: 120,
      render: (name, record) => (
        <Space>
          <Avatar src={record.userAvatar}>{name?.charAt(0)}</Avatar>
          <span>{name}</span>
        </Space>
      )
    },
    {
      title: '评论内容',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true,
      width: 250
    },
    {
      title: '关联视频',
      dataIndex: 'videoTitle',
      key: 'videoTitle',
      ellipsis: true,
      width: 150
    },
    {
      title: '点赞数',
      dataIndex: 'likeCount',
      key: 'likeCount',
      width: 80
    },
    {
      title: '回复数',
      dataIndex: 'replyCount',
      key: 'replyCount',
      width: 80
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => {
        const info = statusMap[status]
        return <Tag color={info.color}>{info.text}</Tag>
      }
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180
    },
    {
      title: '操作',
      key: 'action',
      width: 220,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          {record.status === 'active' && (
            <Popconfirm
              title="确认隐藏"
              description="确定要隐藏这条评论吗？"
              onConfirm={() => handleHide(record)}
              okText="确定"
              cancelText="取消"
            >
              <Button type="link" icon={<StopOutlined />}>
                隐藏
              </Button>
            </Popconfirm>
          )}
          {record.status === 'hidden' && (
            <Popconfirm
              title="确认恢复"
              description="确定要恢复这条评论吗？"
              onConfirm={() => handleShow(record)}
              okText="确定"
              cancelText="取消"
            >
              <Button type="link" icon={<CheckCircleOutlined />}>
                恢复
              </Button>
            </Popconfirm>
          )}
          <Popconfirm
            title="确认删除"
            description="确定要删除这条评论吗？"
            onConfirm={() => handleDelete(record)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  return (
    <div className="comment-management-container">
      <Card>
        <Form layout="inline" onFinish={handleSearch}>
          <Row gutter={[16, 16]} style={{ width: '100%' }}>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="keyword" label="关键词">
                <Input placeholder="请输入关键词" allowClear />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="status" label="状态">
                <Select placeholder="请选择状态" allowClear style={{ width: '100%' }}>
                  <Select.Option value="active">正常</Select.Option>
                  <Select.Option value="hidden">已隐藏</Select.Option>
                  <Select.Option value="deleted">已删除</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Form.Item>
                <Space>
                  <Button type="primary" icon={<SearchOutlined />} htmlType="submit">
                    搜索
                  </Button>
                  <Button onClick={handleReset}>重置</Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>

      <Card title="评论列表" style={{ marginTop: 16 }}>
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
          pagination={{
            ...pagination,
            total,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: (page, pageSize) => {
              setPagination({ current: page, pageSize })
            }
          }}
          scroll={{ x: 1200 }}
        />
      </Card>

      <Modal
        title="评论详情"
        open={detailVisible}
        width={700}
        onCancel={() => setDetailVisible(false)}
        footer={null}
      >
        {currentComment && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="ID" span={1}>{currentComment.id}</Descriptions.Item>
            <Descriptions.Item label="用户" span={1}>
              <Space>
                <Avatar src={currentComment.userAvatar}>{currentComment.userName?.charAt(0)}</Avatar>
                <span>{currentComment.userName}</span>
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label="关联视频" span={2}>{currentComment.videoTitle}</Descriptions.Item>
            <Descriptions.Item label="点赞数" span={1}>{currentComment.likeCount}</Descriptions.Item>
            <Descriptions.Item label="回复数" span={1}>{currentComment.replyCount}</Descriptions.Item>
            <Descriptions.Item label="状态" span={1}>
              <Tag color={statusMap[currentComment.status].color}>
                {statusMap[currentComment.status].text}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="创建时间" span={1}>{currentComment.createdAt}</Descriptions.Item>
            <Descriptions.Item label="评论内容" span={2}>
              {currentComment.content}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  )
}

export default CommentManagement
