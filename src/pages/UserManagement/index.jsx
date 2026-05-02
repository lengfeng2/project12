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
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  KeyOutlined
} from '@ant-design/icons'
import { getUserList, getUserDetail, createUser, updateUser, deleteUser, resetUserPassword } from '@/api/user'

const roleMap = {
  admin: { text: '管理员', color: 'red' },
  editor: { text: '编辑', color: 'blue' },
  viewer: { text: '查看者', color: 'default' }
}

const statusMap = {
  active: { text: '正常', color: 'green' },
  inactive: { text: '禁用', color: 'default' },
  banned: { text: '已封禁', color: 'red' }
}

const UserManagement = () => {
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
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    fetchUsers()
  }, [pagination, searchParams])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const params = {
        page: pagination.current,
        pageSize: pagination.pageSize,
        ...searchParams
      }
      const res = await getUserList(params)
      setData(res.data.list)
      setTotal(res.data.total)
    } catch (error) {
      console.error('获取用户列表失败:', error)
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
    setCurrentUser(null)
    form.resetFields()
    setModalVisible(true)
  }

  const handleEdit = (record) => {
    setCurrentUser(record)
    form.setFieldsValue(record)
    setModalVisible(true)
  }

  const handleView = async (record) => {
    setLoading(true)
    try {
      const res = await getUserDetail(record.id)
      setCurrentUser(res.data)
      setDetailVisible(true)
    } catch (error) {
      console.error('获取用户详情失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (record) => {
    try {
      await deleteUser(record.id)
      message.success('删除成功')
      fetchUsers()
    } catch (error) {
      console.error('删除失败:', error)
    }
  }

  const handleResetPassword = async (record) => {
    try {
      await resetUserPassword(record.id)
      message.success('密码重置成功')
    } catch (error) {
      console.error('密码重置失败:', error)
    }
  }

  const handleSubmit = async (values) => {
    try {
      if (currentUser) {
        await updateUser(currentUser.id, values)
        message.success('更新成功')
      } else {
        await createUser(values)
        message.success('创建成功')
      }
      setModalVisible(false)
      fetchUsers()
    } catch (error) {
      console.error('提交失败:', error)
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
      title: '头像',
      dataIndex: 'avatar',
      key: 'avatar',
      width: 80,
      render: (avatar, record) => (
        <Avatar src={avatar}>{record.name?.charAt(0)}</Avatar>
      )
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
      width: 120
    },
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      width: 100
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      width: 150
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
      width: 120
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      width: 100,
      render: (role) => {
        const info = roleMap[role]
        return <Tag color={info.color}>{info.text}</Tag>
      }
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
      title: '视频数量',
      dataIndex: 'videoCount',
      key: 'videoCount',
      width: 100
    },
    {
      title: '最后登录',
      dataIndex: 'lastLoginAt',
      key: 'lastLoginAt',
      width: 180
    },
    {
      title: '操作',
      key: 'action',
      width: 250,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small" wrap>
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确认重置密码"
            description="确定要重置该用户的密码吗？"
            onConfirm={() => handleResetPassword(record)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" icon={<KeyOutlined />}>
              重置密码
            </Button>
          </Popconfirm>
          <Popconfirm
            title="确认删除"
            description="确定要删除这个用户吗？"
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
    <div className="user-management-container">
      <Card>
        <Form layout="inline" onFinish={handleSearch}>
          <Row gutter={[16, 16]} style={{ width: '100%' }}>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="keyword" label="关键词">
                <Input placeholder="用户名/姓名/邮箱" allowClear />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="role" label="角色">
                <Select placeholder="请选择角色" allowClear style={{ width: '100%' }}>
                  <Select.Option value="admin">管理员</Select.Option>
                  <Select.Option value="editor">编辑</Select.Option>
                  <Select.Option value="viewer">查看者</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Form.Item name="status" label="状态">
                <Select placeholder="请选择状态" allowClear style={{ width: '100%' }}>
                  <Select.Option value="active">正常</Select.Option>
                  <Select.Option value="inactive">禁用</Select.Option>
                  <Select.Option value="banned">已封禁</Select.Option>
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
        title="用户列表"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新增用户
          </Button>
        }
        style={{ marginTop: 16 }}
      >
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
          scroll={{ x: 1500 }}
        />
      </Card>

      <Modal
        title={currentUser ? '编辑用户' : '新增用户'}
        open={modalVisible}
        width={600}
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
            role: 'viewer',
            status: 'active'
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="username"
                label="用户名"
                rules={[{ required: true, message: '请输入用户名' }]}
              >
                <Input placeholder="请输入用户名" disabled={!!currentUser} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="name"
                label="姓名"
                rules={[{ required: true, message: '请输入姓名' }]}
              >
                <Input placeholder="请输入姓名" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="email"
                label="邮箱"
                rules={[
                  { required: true, message: '请输入邮箱' },
                  { type: 'email', message: '请输入正确的邮箱格式' }
                ]}
              >
                <Input placeholder="请输入邮箱" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="phone"
                label="手机号"
                rules={[
                  {
                    pattern: /^1[3-9]\d{9}$/,
                    message: '请输入正确的手机号格式'
                  }
                ]}
              >
                <Input placeholder="请输入手机号" maxLength={11} />
              </Form.Item>
            </Col>
            {!currentUser && (
              <Col span={12}>
                <Form.Item
                  name="password"
                  label="密码"
                  rules={[{ required: true, message: '请输入密码' }]}
                >
                  <Input.Password placeholder="请输入密码" />
                </Form.Item>
              </Col>
            )}
            <Col span={12}>
              <Form.Item
                name="role"
                label="角色"
                rules={[{ required: true, message: '请选择角色' }]}
              >
                <Select placeholder="请选择角色">
                  <Select.Option value="admin">管理员</Select.Option>
                  <Select.Option value="editor">编辑</Select.Option>
                  <Select.Option value="viewer">查看者</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="status" label="状态">
                <Select>
                  <Select.Option value="active">正常</Select.Option>
                  <Select.Option value="inactive">禁用</Select.Option>
                  <Select.Option value="banned">已封禁</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      <Modal
        title="用户详情"
        open={detailVisible}
        width={700}
        onCancel={() => setDetailVisible(false)}
        footer={null}
      >
        {currentUser && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="ID" span={1}>{currentUser.id}</Descriptions.Item>
            <Descriptions.Item label="头像" span={1}>
              <Avatar size={64} src={currentUser.avatar}>{currentUser.name?.charAt(0)}</Avatar>
            </Descriptions.Item>
            <Descriptions.Item label="用户名" span={1}>{currentUser.username}</Descriptions.Item>
            <Descriptions.Item label="姓名" span={1}>{currentUser.name}</Descriptions.Item>
            <Descriptions.Item label="邮箱" span={1}>{currentUser.email}</Descriptions.Item>
            <Descriptions.Item label="手机号" span={1}>{currentUser.phone || '-'}</Descriptions.Item>
            <Descriptions.Item label="角色" span={1}>
              <Tag color={roleMap[currentUser.role].color}>
                {roleMap[currentUser.role].text}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="状态" span={1}>
              <Tag color={statusMap[currentUser.status].color}>
                {statusMap[currentUser.status].text}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="视频数量" span={1}>{currentUser.videoCount}</Descriptions.Item>
            <Descriptions.Item label="最后登录" span={1}>{currentUser.lastLoginAt || '-'}</Descriptions.Item>
            <Descriptions.Item label="创建时间" span={1}>{currentUser.createdAt}</Descriptions.Item>
            <Descriptions.Item label="更新时间" span={1}>{currentUser.updatedAt}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  )
}

export default UserManagement
