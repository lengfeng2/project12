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
  Image,
  Card,
  Row,
  Col,
  Descriptions
} from 'antd'
import {
  SearchOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  EyeOutlined
} from '@ant-design/icons'
import { getVideoList, getVideoDetail, auditVideo } from '@/api/video'
import { getAllCategories } from '@/api/category'

const { TextArea } = Input

const VideoAudit = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10
  })
  const [searchParams, setSearchParams] = useState({ status: 'pending' })
  const [detailVisible, setDetailVisible] = useState(false)
  const [currentVideo, setCurrentVideo] = useState(null)
  const [categories, setCategories] = useState([])
  const [auditModalVisible, setAuditModalVisible] = useState(false)
  const [auditForm] = Form.useForm()

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchVideos()
  }, [pagination, searchParams])

  const fetchCategories = async () => {
    try {
      const res = await getAllCategories()
      setCategories(res.data || [])
    } catch (error) {
      console.error('获取分类失败:', error)
    }
  }

  const fetchVideos = async () => {
    setLoading(true)
    try {
      const params = {
        page: pagination.current,
        pageSize: pagination.pageSize,
        ...searchParams
      }
      const res = await getVideoList(params)
      setData(res.data.list)
      setTotal(res.data.total)
    } catch (error) {
      console.error('获取视频列表失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (values) => {
    setSearchParams({ ...values, status: 'pending' })
    setPagination(prev => ({ ...prev, current: 1 }))
  }

  const handleReset = () => {
    setSearchParams({ status: 'pending' })
    setPagination(prev => ({ ...prev, current: 1 }))
  }

  const handleView = async (record) => {
    setLoading(true)
    try {
      const res = await getVideoDetail(record.id)
      setCurrentVideo(res.data)
      setDetailVisible(true)
    } catch (error) {
      console.error('获取视频详情失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAudit = (record) => {
    setCurrentVideo(record)
    auditForm.resetFields()
    setAuditModalVisible(true)
  }

  const handleAuditSubmit = async (values) => {
    if (!currentVideo) return
    setLoading(true)
    try {
      await auditVideo(currentVideo.id, values)
      message.success('审核成功')
      setAuditModalVisible(false)
      fetchVideos()
    } catch (error) {
      console.error('审核失败:', error)
    } finally {
      setLoading(false)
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
      title: '封面',
      dataIndex: 'cover',
      key: 'cover',
      width: 120,
      render: (cover) => <Image width={100} height={60} src={cover} />
    },
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true
    },
    {
      title: '分类',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 100
    },
    {
      title: '标签',
      dataIndex: 'tags',
      key: 'tags',
      width: 150,
      render: (tags) => (
        <Space wrap>
          {tags?.map((tag, index) => (
            <Tag key={index}>{tag}</Tag>
          ))}
        </Space>
      )
    },
    {
      title: '作者',
      dataIndex: 'author',
      key: 'author',
      width: 100
    },
    {
      title: '提交时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="link" icon={<CheckCircleOutlined />} onClick={() => handleAudit(record)}>
            审核
          </Button>
        </Space>
      )
    }
  ]

  return (
    <div className="video-audit-container">
      <Card>
        <Form layout="inline" onFinish={handleSearch}>
          <Row gutter={[16, 16]} style={{ width: '100%' }}>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="keyword" label="关键词">
                <Input placeholder="请输入关键词" allowClear />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="categoryId" label="分类">
                <Select placeholder="请选择分类" allowClear style={{ width: '100%' }}>
                  {categories.map(cat => (
                    <Select.Option key={cat.id} value={cat.id}>{cat.name}</Select.Option>
                  ))}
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

      <Card title="待审核视频列表" style={{ marginTop: 16 }}>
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
        title="视频详情"
        open={detailVisible}
        width={800}
        onCancel={() => setDetailVisible(false)}
        footer={null}
      >
        {currentVideo && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="ID" span={1}>{currentVideo.id}</Descriptions.Item>
            <Descriptions.Item label="标题" span={1}>{currentVideo.title}</Descriptions.Item>
            <Descriptions.Item label="封面" span={2}>
              <Image width={200} height={120} src={currentVideo.cover} />
            </Descriptions.Item>
            <Descriptions.Item label="分类" span={1}>{currentVideo.categoryName}</Descriptions.Item>
            <Descriptions.Item label="标签" span={1}>
              <Space wrap>
                {currentVideo.tags?.map((tag, index) => (
                  <Tag key={index}>{tag}</Tag>
                ))}
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label="时长" span={1}>{currentVideo.duration} 秒</Descriptions.Item>
            <Descriptions.Item label="作者" span={1}>{currentVideo.author}</Descriptions.Item>
            <Descriptions.Item label="提交时间" span={1}>{currentVideo.createdAt}</Descriptions.Item>
            <Descriptions.Item label="描述" span={2}>{currentVideo.description}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>

      <Modal
        title="视频审核"
        open={auditModalVisible}
        onCancel={() => setAuditModalVisible(false)}
        onOk={() => auditForm.submit()}
        confirmLoading={loading}
      >
        <Form form={auditForm} layout="vertical" onFinish={handleAuditSubmit}>
          <Form.Item
            name="status"
            label="审核结果"
            rules={[{ required: true, message: '请选择审核结果' }]}
          >
            <Select placeholder="请选择审核结果">
              <Select.Option value="approved">审核通过</Select.Option>
              <Select.Option value="rejected">审核驳回</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="reason" label="审核原因">
            <TextArea rows={4} placeholder="请输入审核原因" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default VideoAudit
