import Mock from 'mockjs'

const logList = Mock.mock({
  'list|200': [{
    'id|+1': 1,
    'userId|1-30': 1,
    'userName': '@cname',
    'action|1': ['login', 'logout', 'create', 'update', 'delete', 'upload', 'audit', 'export'],
    'module|1': ['视频管理', '分类管理', '标签管理', '评论管理', '用户管理', '系统设置'],
    'targetType|1': ['video', 'category', 'tag', 'comment', 'user', 'setting'],
    'targetId|1-100': 1,
    'targetName': '@ctitle(5, 20)',
    'content': '@cparagraph(1, 2)',
    'ip': '@ip',
    'userAgent': '@url',
    'status|1': ['success', 'failed'],
    'createdAt': '@datetime'
  }]
}).list

Mock.mock(/\/api\/logs(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const page = parseInt(url.searchParams.get('page') || '1')
  const pageSize = parseInt(url.searchParams.get('pageSize') || '10')
  const keyword = url.searchParams.get('keyword') || ''
  const action = url.searchParams.get('action')
  const module = url.searchParams.get('module')
  const status = url.searchParams.get('status')
  const userId = url.searchParams.get('userId')
  
  let filteredList = [...logList]
  
  if (keyword) {
    filteredList = filteredList.filter(log => 
      log.targetName.includes(keyword) || log.content.includes(keyword) || log.userName.includes(keyword)
    )
  }
  
  if (action) {
    filteredList = filteredList.filter(log => log.action === action)
  }
  
  if (module) {
    filteredList = filteredList.filter(log => log.module === module)
  }
  
  if (status) {
    filteredList = filteredList.filter(log => log.status === status)
  }
  
  if (userId) {
    filteredList = filteredList.filter(log => log.userId === parseInt(userId))
  }
  
  filteredList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  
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

Mock.mock(/\/api\/logs\/\d+$/, 'get', (options) => {
  const id = parseInt(options.url.match(/\/api\/logs\/(\d+)/)[1])
  const log = logList.find(l => l.id === id)
  
  if (log) {
    return {
      code: 200,
      message: '获取成功',
      data: log
    }
  }
  
  return {
    code: 404,
    message: '日志不存在',
    data: null
  }
})
