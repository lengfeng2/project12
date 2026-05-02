import Mock from 'mockjs'

const adminUser = {
  id: 1,
  username: 'admin',
  password: 'admin123',
  name: '系统管理员',
  role: 'admin',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
  email: 'admin@example.com'
}

Mock.mock('/api/auth/login', 'post', (options) => {
  const { username, password } = JSON.parse(options.body)
  
  if (username === adminUser.username && password === adminUser.password) {
    return {
      code: 200,
      message: '登录成功',
      data: {
        token: Mock.Random.guid(),
        user: {
          id: adminUser.id,
          username: adminUser.username,
          name: adminUser.name,
          role: adminUser.role,
          avatar: adminUser.avatar,
          email: adminUser.email
        }
      }
    }
  }
  
  return {
    code: 401,
    message: '用户名或密码错误',
    data: null
  }
})

Mock.mock('/api/auth/info', 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: {
      id: adminUser.id,
      username: adminUser.username,
      name: adminUser.name,
      role: adminUser.role,
      avatar: adminUser.avatar,
      email: adminUser.email
    }
  }
})

Mock.mock('/api/auth/logout', 'post', () => {
  return {
    code: 200,
    message: '退出成功',
    data: null
  }
})
