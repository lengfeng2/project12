import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Table,
  Button,
  Input,
  Select,
  DatePicker,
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
  Descriptions,
  Badge,
  Upload
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  AuditOutlined,
  UploadOutlined
} from '@ant-design/icons'
import dayjs from 'dayjs'
import {
  getVideoList,
  createVideo,
  updateVideo,
  deleteVideo,
  batchDeleteVideos,
  getVideoDetail,
  auditVideo
} from '@/api/video'
import { getAllCategories } from '@/api/category'
import { getAllTags } from '@/api/tag'
import './index.css'

const { RangePicker } = DatePicker
const { TextArea } = Input

const statusMap = {
  draft: { text: '草稿', color: 'default' },
  pending: { text: '待审核', color: 'orange' },
  approved: { text: '已通过', color: 'green' },
  rejected: { text: '已驳回', color: 'red' }
}

const VideoManagement = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10
  })
  const [searchParams, setSearchParams] = useState({})
  const [modalVisible, setModalVisible] = useState(false)
  const [detailVisible, setDetailVisible] = useState(false)
  const [currentVideo, setCurrentVideo] = useState(null)
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [auditModalVisible, setAuditModalVisible] = useState(false)
  const [auditForm] = Form.useForm()
  const [coverFileList, setCoverFileList] = useState([])

  useEffect(() => {
    fetchCategories()
    fetchTags()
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

  const fetchTags = async () => {
    try {
      const res = await getAllTags()
      setTags(res.data || [])
    } catch (error) {
      console.error('获取标签失败:', error)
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
    setSearchParams(values)
    setPagination(prev => ({ ...prev, current: 1 }))
  }

  const handleReset = () => {
    setSearchParams({})
    setPagination(prev => ({ ...prev, current: 1 }))
  }

  const handleAdd = () => {
    setCurrentVideo(null)
    form.resetFields()
    setCoverFileList([])
    setModalVisible(true)
  }

  const handleEdit = async (record) => {
    setLoading(true)
    try {
      const res = await getVideoDetail(record.id)
      setCurrentVideo(res.data)
      form.setFieldsValue({
        ...res.data,
        tags: res.data.tags
      })
      if (res.data.cover) {
        setCoverFileList([
          {
            uid: '-1',
            name: 'cover.jpg',
            status: 'done',
            url: res.data.cover
          }
        ])
      } else {
        setCoverFileList([])
      }
      setModalVisible(true)
    } catch (error) {
      console.error('获取视频详情失败:', error)
    } finally {
      setLoading(false)
    }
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

  const handleDelete = async (record) => {
    try {
      await deleteVideo(record.id)
      message.success('删除成功')
      fetchVideos()
    } catch (error) {
      console.error('删除失败:', error)
    }
  }

  const handleBatchDelete = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的视频')
      return
    }
    try {
      await batchDeleteVideos(selectedRowKeys)
      message.success('批量删除成功')
      setSelectedRowKeys([])
      fetchVideos()
    } catch (error) {
      console.error('批量删除失败:', error)
    }
  }

  const handleSubmit = async (values) => {
    try {
      if (currentVideo) {
        await updateVideo(currentVideo.id, values)
        message.success('更新成功')
      } else {
        await createVideo(values)
        message.success('创建成功')
      }
      setModalVisible(false)
      fetchVideos()
    } catch (error) {
      console.error('提交失败:', error)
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
      title: '播放量',
      dataIndex: 'viewCount',
      key: 'viewCount',
      width: 100,
      render: (count) => count.toLocaleString()
    },
    {
      title: '作者',
      dataIndex: 'author',
      key: 'author',
      width: 100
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
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          {record.status === 'pending' && (
            <Button type="link" icon={<AuditOutlined />} onClick={() => handleAudit(record)}>
              审核
            </Button>
          )}
          <Popconfirm
            title="确认删除"
            description="确定要删除这个视频吗？此操作不可恢复。"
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

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys
  }

  return (
    <div className="video-management-container">
      <Card className="search-card">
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
              <Form.Item name="status" label="状态">
                <Select placeholder="请选择状态" allowClear style={{ width: '100%' }}>
                  <Select.Option value="draft">草稿</Select.Option>
                  <Select.Option value="pending">待审核</Select.Option>
                  <Select.Option value="approved">已通过</Select.Option>
                  <Select.Option value="rejected">已驳回</Select.Option>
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

      <Card
        title="视频列表"
        extra={
          <Space>
            {selectedRowKeys.length > 0 && (
              <Popconfirm
                title="确认批量删除"
                description={`确定要删除选中的 ${selectedRowKeys.length} 个视频吗？`}
                onConfirm={handleBatchDelete}
                okText="确定"
                cancelText="取消"
              >
                <Button danger>
                  批量删除 ({selectedRowKeys.length})
                </Button>
              </Popconfirm>
            )}
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
              上传视频
            </Button>
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
          rowSelection={rowSelection}
          pagination={{
            ...pagination,
            total,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: (page, pageSize) => {
              setPagination({ current: page, pageSize })
            }
          }}
          scroll={{ x: 1400 }}
        />
      </Card>

      <Modal
        title={currentVideo ? '编辑视频' : '上传视频'}
        open={modalVisible}
        width={700}
        onCancel={() => setModalVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={loading}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            status: 'draft'
          }}
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="title"
                label="视频标题"
                rules={[{ required: true, message: '请输入视频标题' }]}
              >
                <Input placeholder="请输入视频标题" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="description" label="视频描述">
                <TextArea rows={4} placeholder="请输入视频描述" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="categoryId"
                label="视频分类"
                rules={[{ required: true, message: '请选择视频分类' }]}
              >
                <Select placeholder="请选择视频分类">
                  {categories.map(cat => (
                    <Select.Option key={cat.id} value={cat.id}>{cat.name}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="tags" label="视频标签">
                <Select
                  mode="multiple"
                  placeholder="请选择标签"
                  options={tags.map(tag => ({ label: tag.name, value: tag.name }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="duration"
                label="视频时长(秒)"
                rules={[{ required: true, message: '请输入视频时长' }]}
              >
                <Input type="number" placeholder="请输入视频时长" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="status" label="发布状态">
                <Select>
                  <Select.Option value="draft">保存为草稿</Select.Option>
                  <Select.Option value="pending">提交审核</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="cover" label="视频封面">
                <Upload
                  listType="picture-card"
                  maxCount={1}
                  fileList={coverFileList}
                  beforeUpload={() => false}
                  onChange={(info) => {
                    const { fileList } = info
                    setCoverFileList(fileList)
                    if (fileList.length > 0) {
                      const lastFile = fileList[fileList.length - 1]
                      if (lastFile.url) {
                        form.setFieldValue('cover', lastFile.url)
                      }
                    } else {
                      form.setFieldValue('cover', '')
                    }
                  }}
                  customRequest={(options) => {
                    const { onSuccess, file, onError } = options
                    const reader = new FileReader()
                    reader.addEventListener('load', () => {
                      const base64 = reader.result
                      setCoverFileList([
                        {
                          uid: file.uid || '-1',
                          name: file.name,
                          status: 'done',
                          url: base64
                        }
                      ])
                      form.setFieldValue('cover', base64)
                      onSuccess({ url: base64 })
                    })
                    reader.addEventListener('error', () => {
                      onError(new Error('读取文件失败'))
                    })
                    reader.readAsDataURL(file)
                  }}
                >
                  {coverFileList.length === 0 && (
                    <div>
                      <UploadOutlined />
                      <div style={{ marginTop: 8 }}>上传封面</div>
                    </div>
                  )}
                </Upload>
                <div style={{ fontSize: 12, color: '#999', marginTop: 8 }}>
                  建议尺寸：800 x 450 像素，支持 JPG、PNG 格式
                </div>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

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
            <Descriptions.Item label="状态" span={1}>
              <Tag color={statusMap[currentVideo.status].color}>
                {statusMap[currentVideo.status].text}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="时长" span={1}>{currentVideo.duration} 秒</Descriptions.Item>
            <Descriptions.Item label="播放量" span={1}>{currentVideo.viewCount.toLocaleString()}</Descriptions.Item>
            <Descriptions.Item label="点赞数" span={1}>{currentVideo.likeCount.toLocaleString()}</Descriptions.Item>
            <Descriptions.Item label="评论数" span={1}>{currentVideo.commentCount.toLocaleString()}</Descriptions.Item>
            <Descriptions.Item label="作者" span={1}>{currentVideo.author}</Descriptions.Item>
            <Descriptions.Item label="创建时间" span={1}>{currentVideo.createdAt}</Descriptions.Item>
            <Descriptions.Item label="更新时间" span={1}>{currentVideo.updatedAt}</Descriptions.Item>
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

export default VideoManagement
