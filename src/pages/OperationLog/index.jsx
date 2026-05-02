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
  Card,
  Row,
  Col,
  Avatar,
  Descriptions
} from 'antd'
import {
  SearchOutlined,
  EyeOutlined
} from '@ant-design/icons'
import { getLogList, getLogDetail } from '@/api/log'

const actionMap = {
  login: { text: '登录', color: 'blue' },
  logout: { text: '登出', color: 'default' },
  create: { text: '创建', color: 'green' },
  update: { text: '更新', color: 'orange' },
  delete: { text: '删除', color: 'red' },
  upload: { text: '上传', color: 'purple' },
  audit: { text: '审核', color: 'cyan' },
  export: { text: '导出', color: 'magenta' }
}

const moduleMap = {
  '视频管理': 'blue',
  '分类管理': 'green',
  '标签管理': 'orange',
  '评论管理': 'purple',
  '用户管理': 'cyan',
  '系统设置': 'magenta'
}

const statusMap = {
  success: { text: '成功', color: 'green' },
  failed: { text: '失败', color: 'red' }
}

const OperationLog = () => {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10
  })
  const [searchParams, setSearchParams] = useState({})
  const [detailVisible, setDetailVisible] = useState(false)
  const [currentLog, setCurrentLog] = useState(null)

  useEffect(() => {
    fetchLogs()
  }, [pagination, searchParams])

  const fetchLogs = async () => {
    setLoading(true)
    try {
      const params = {
        page: pagination.current,
        pageSize: pagination.pageSize,
        ...searchParams
      }
      const res = await getLogList(params)
      setData(res.data.list)
      setTotal(res.data.total)
    } catch (error) {
      console.error('获取日志列表失败:', error)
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
      const res = await getLogDetail(record.id)
      setCurrentLog(res.data)
      setDetailVisible(true)
    } catch (error) {
      console.error('获取日志详情失败:', error)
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
      title: '操作人',
      dataIndex: 'userName',
      key: 'userName',
      width: 100
    },
    {
      title: '操作类型',
      dataIndex: 'action',
      key: 'action',
      width: 100,
      render: (action) => {
        const info = actionMap[action] || { text: action, color: 'default' }
        return <Tag color={info.color}>{info.text}</Tag>
      }
    },
    {
      title: '操作模块',
      dataIndex: 'module',
      key: 'module',
      width: 120,
      render: (module) => (
        <Tag color={moduleMap[module] || 'default'}>{module}</Tag>
      )
    },
    {
      title: '操作目标',
      dataIndex: 'targetName',
      key: 'targetName',
      ellipsis: true,
      width: 150
    },
    {
      title: '操作内容',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true,
      width: 200
    },
    {
      title: 'IP地址',
      dataIndex: 'ip',
      key: 'ip',
      width: 130
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status) => {
        const info = statusMap[status]
        return <Tag color={info.color}>{info.text}</Tag>
      }
    },
    {
      title: '操作时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180
    },
    {
      title: '操作',
      key: 'action',
      width: 80,
      fixed: 'right',
      render: (_, record) => (
        <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
          详情
        </Button>
      )
    }
  ]

  return (
    <div className="operation-log-container">
      <Card>
        <Form layout="inline" onFinish={handleSearch}>
          <Row gutter={[16, 16]} style={{ width: '100%' }}>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="keyword" label="关键词">
                <Input placeholder="操作人/目标/内容" allowClear />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="action" label="操作类型">
                <Select placeholder="请选择操作类型" allowClear style={{ width: '100%' }}>
                  <Select.Option value="login">登录</Select.Option>
                  <Select.Option value="logout">登出</Select.Option>
                  <Select.Option value="create">创建</Select.Option>
                  <Select.Option value="update">更新</Select.Option>
                  <Select.Option value="delete">删除</Select.Option>
                  <Select.Option value="upload">上传</Select.Option>
                  <Select.Option value="audit">审核</Select.Option>
                  <Select.Option value="export">导出</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="module" label="操作模块">
                <Select placeholder="请选择模块" allowClear style={{ width: '100%' }}>
                  <Select.Option value="视频管理">视频管理</Select.Option>
                  <Select.Option value="分类管理">分类管理</Select.Option>
                  <Select.Option value="标签管理">标签管理</Select.Option>
                  <Select.Option value="评论管理">评论管理</Select.Option>
                  <Select.Option value="用户管理">用户管理</Select.Option>
                  <Select.Option value="系统设置">系统设置</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="status" label="状态">
                <Select placeholder="请选择状态" allowClear style={{ width: '100%' }}>
                  <Select.Option value="success">成功</Select.Option>
                  <Select.Option value="failed">失败</Select.Option>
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

      <Card title="操作日志列表" style={{ marginTop: 16 }}>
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
          scroll={{ x: 1400 }}
        />
      </Card>

      <Modal
        title="日志详情"
        open={detailVisible}
        width={700}
        onCancel={() => setDetailVisible(false)}
        footer={null}
      >
        {currentLog && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="ID" span={1}>{currentLog.id}</Descriptions.Item>
            <Descriptions.Item label="操作人" span={1}>{currentLog.userName}</Descriptions.Item>
            <Descriptions.Item label="操作类型" span={1}>
              <Tag color={actionMap[currentLog.action]?.color || 'default'}>
                {actionMap[currentLog.action]?.text || currentLog.action}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="操作模块" span={1}>
              <Tag color={moduleMap[currentLog.module] || 'default'}>
                {currentLog.module}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="目标类型" span={1}>{currentLog.targetType}</Descriptions.Item>
            <Descriptions.Item label="目标ID" span={1}>{currentLog.targetId}</Descriptions.Item>
            <Descriptions.Item label="目标名称" span={2}>{currentLog.targetName}</Descriptions.Item>
            <Descriptions.Item label="操作内容" span={2}>{currentLog.content}</Descriptions.Item>
            <Descriptions.Item label="IP地址" span={1}>{currentLog.ip}</Descriptions.Item>
            <Descriptions.Item label="状态" span={1}>
              <Tag color={statusMap[currentLog.status].color}>
                {statusMap[currentLog.status].text}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="操作时间" span={2}>{currentLog.createdAt}</Descriptions.Item>
            <Descriptions.Item label="用户代理" span={2}>{currentLog.userAgent}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  )
}

export default OperationLog
