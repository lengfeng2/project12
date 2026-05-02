import Mock from 'mockjs'

const userList = Mock.mock({
  'list|30': [{
    'id|+1': 1,
    'username': '@lower(@word(5, 10))',
    'name': '@cname',
    'email': '@email',
    'phone': /^1[3-9]\d{9}$/,
    'avatar': '@image("100x100", "#89CFF0", "#FFF", "头像")',
    'role|1': ['admin', 'editor', 'viewer'],
    'status|1': ['active', 'inactive', 'banned'],
    'videoCount|0-100': 0,
    'lastLoginAt': '@datetime',
    'createdAt': '@datetime',
    'updatedAt': '@datetime'
  }]
}).list

Mock.mock(/\/api\/users(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const page = parseInt(url.searchParams.get('page') || '1')
  const pageSize = parseInt(url.searchParams.get('pageSize') || '10')
  const keyword = url.searchParams.get('keyword') || ''
  const role = url.searchParams.get('role')
  const status = url.searchParams.get('status')
  
  let filteredList = [...userList]
  
  if (keyword) {
    filteredList = filteredList.filter(user => 
      user.username.includes(keyword) || user.name.includes(keyword) || user.email.includes(keyword)
    )
  }
  
  if (role) {
    filteredList = filteredList.filter(user => user.role === role)
  }
  
  if (status) {
    filteredList = filteredList.filter(user => user.status === status)
  }
  
  const total = filteredList.length
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const list = filteredList.slice(start, end)
  
  return {
    code: 200,
    message: '获取成功',
    data: {
      list,
      total,
      page,
      pageSize
    }
  }
})

Mock.mock(/\/api\/users\/\d+$/, 'get', (options) => {
  const id = parseInt(options.url.match(/\/api\/users\/(\d+)/)[1])
  const user = userList.find(u => u.id === id)
  
  if (user) {
    return {
      code: 200,
      message: '获取成功',
      data: user
    }
  }
  
  return {
    code: 404,
    message: '用户不存在',
    data: null
  }
})

Mock.mock('/api/users', 'post', (options) => {
  const data = JSON.parse(options.body)
  const newUser = {
    id: userList.length + 1,
    ...data,
    videoCount: 0,
    lastLoginAt: null,
    createdAt: Mock.mock('@datetime'),
    updatedAt: Mock.mock('@datetime')
  }
  userList.unshift(newUser)
  
  return {
    code: 200,
    message: '创建成功',
    data: newUser
  }
})

Mock.mock(/\/api\/users\/\d+$/, 'put', (options) => {
  const id = parseInt(options.url.match(/\/api\/users\/(\d+)/)[1])
  const data = JSON.parse(options.body)
  const index = userList.findIndex(u => u.id === id)
  
  if (index !== -1) {
    userList[index] = {
      ...userList[index],
      ...data,
      updatedAt: Mock.mock('@datetime')
    }
    
    return {
      code: 200,
      message: '更新成功',
      data: userList[index]
    }
  }
  
  return {
    code: 404,
    message: '用户不存在',
    data: null
  }
})

Mock.mock(/\/api\/users\/\d+$/, 'delete', (options) => {
  const id = parseInt(options.url.match(/\/api\/users\/(\d+)/)[1])
  const index = userList.findIndex(u => u.id === id)
  
  if (index !== -1) {
    userList.splice(index, 1)
    return {
      code: 200,
      message: '删除成功',
      data: null
    }
  }
  
  return {
    code: 404,
    message: '用户不存在',
    data: null
  }
})

Mock.mock(/\/api\/users\/\d+\/reset-password$/, 'post', (options) => {
  const id = parseInt(options.url.match(/\/api\/users\/(\d+)\/reset-password/)[1])
  const index = userList.findIndex(u => u.id === id)
  
  if (index !== -1) {
    userList[index].updatedAt = Mock.mock('@datetime')
    return {
      code: 200,
      message: '密码重置成功',
      data: null
    }
  }
  
  return {
    code: 404,
    message: '用户不存在',
    data: null
  }
})
