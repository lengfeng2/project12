import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import { Layout, Menu, Avatar, Dropdown, Button, theme, message, Modal } from 'antd'
import {
  DashboardOutlined,
  VideoCameraOutlined,
  AuditOutlined,
  FolderOutlined,
  TagsOutlined,
  MessageOutlined,
  UserOutlined,
  BarChartOutlined,
  FileTextOutlined,
  SettingOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined
} from '@ant-design/icons'
import { logout } from '@/api/auth'
import './index.css'

const { Header, Sider, Content } = Layout

const menuItems = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: '后台首页'
  },
  {
    key: '/videos',
    icon: <VideoCameraOutlined />,
    label: '视频管理'
  },
  {
    key: '/audit',
    icon: <AuditOutlined />,
    label: '视频审核'
  },
  {
    key: '/categories',
    icon: <FolderOutlined />,
    label: '分类管理'
  },
  {
    key: '/tags',
    icon: <TagsOutlined />,
    label: '标签管理'
  },
  {
    key: '/comments',
    icon: <MessageOutlined />,
    label: '评论管理'
  },
  {
    key: '/users',
    icon: <UserOutlined />,
    label: '用户管理'
  },
  {
    key: '/reports',
    icon: <BarChartOutlined />,
    label: '数据报表'
  },
  {
    key: '/logs',
    icon: <FileTextOutlined />,
    label: '操作日志'
  },
  {
    key: '/settings',
    icon: <SettingOutlined />,
    label: '系统设置'
  }
]

const MainLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [userInfo, setUserInfo] = useState(null)
  const {
    token: { colorBgContainer }
  } = theme.useToken()

  useEffect(() => {
    const userStr = localStorage.getItem('userInfo')
    if (userStr) {
      setUserInfo(JSON.parse(userStr))
    }
  }, [])

  const handleMenuClick = (e) => {
    navigate(e.key)
  }

  const handleLogout = () => {
    Modal.confirm({
      title: '确认退出',
      content: '确定要退出登录吗？',
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        try {
          await logout()
          localStorage.removeItem('token')
          localStorage.removeItem('userInfo')
          message.success('退出成功')
          navigate('/login')
        } catch (error) {
          console.error('退出失败:', error)
        }
      }
    })
  }

  const userMenuItems = [
    {
      key: '1',
      icon: <UserOutlined />,
      label: '个人中心'
    },
    {
      key: '2',
      icon: <SettingOutlined />,
      label: '个人设置'
    },
    {
      key: '3',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout
    }
  ]

  return (
    <Layout className="layout-container">
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="logo">{collapsed ? 'V' : '视频管理平台'}</div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: '0 24px',
            background: colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64
            }}
          />
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar src={userInfo?.avatar} icon={<UserOutlined />} />
              <span>{userInfo?.name || '管理员'}</span>
            </div>
          </Dropdown>
        </Header>
        <Content className="site-layout-content">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout
