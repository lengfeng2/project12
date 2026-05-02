import Mock from 'mockjs'

const commentList = Mock.mock({
  'list|100': [{
    'id|+1': 1,
    'content': '@cparagraph(1, 2)',
    'videoId|1-50': 1,
    'videoTitle': '@ctitle(10, 30)',
    'userId|1-20': 1,
    'userName': '@cname',
    'userAvatar': '@image("100x100", "#89CFF0", "#FFF", "头像")',
    'parentId|0-50': 0,
    'status|1': ['active', 'hidden', 'deleted'],
    'likeCount|0-1000': 0,
    'replyCount|0-100': 0,
    'createdAt': '@datetime',
    'updatedAt': '@datetime'
  }]
}).list

Mock.mock(/\/api\/comments(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const page = parseInt(url.searchParams.get('page') || '1')
  const pageSize = parseInt(url.searchParams.get('pageSize') || '10')
  const keyword = url.searchParams.get('keyword') || ''
  const videoId = url.searchParams.get('videoId')
  const status = url.searchParams.get('status')
  const userId = url.searchParams.get('userId')
  
  let filteredList = [...commentList]
  
  if (keyword) {
    filteredList = filteredList.filter(comment => 
      comment.content.includes(keyword)
    )
  }
  
  if (videoId) {
    filteredList = filteredList.filter(comment => comment.videoId === parseInt(videoId))
  }
  
  if (status) {
    filteredList = filteredList.filter(comment => comment.status === status)
  }
  
  if (userId) {
    filteredList = filteredList.filter(comment => comment.userId === parseInt(userId))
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

Mock.mock(/\/api\/comments\/\d+$/, 'get', (options) => {
  const id = parseInt(options.url.match(/\/api\/comments\/(\d+)/)[1])
  const comment = commentList.find(c => c.id === id)
  
  if (comment) {
    return {
      code: 200,
      message: '获取成功',
      data: comment
    }
  }
  
  return {
    code: 404,
    message: '评论不存在',
    data: null
  }
})

Mock.mock(/\/api\/comments\/\d+\/status$/, 'post', (options) => {
  const id = parseInt(options.url.match(/\/api\/comments\/(\d+)\/status/)[1])
  const { status } = JSON.parse(options.body)
  const index = commentList.findIndex(c => c.id === id)
  
  if (index !== -1) {
    commentList[index].status = status
    commentList[index].updatedAt = Mock.mock('@datetime')
    
    return {
      code: 200,
      message: '状态更新成功',
      data: commentList[index]
    }
  }
  
  return {
    code: 404,
    message: '评论不存在',
    data: null
  }
})

Mock.mock(/\/api\/comments\/\d+$/, 'delete', (options) => {
  const id = parseInt(options.url.match(/\/api\/comments\/(\d+)/)[1])
  const index = commentList.findIndex(c => c.id === id)
  
  if (index !== -1) {
    commentList.splice(index, 1)
    return {
      code: 200,
      message: '删除成功',
      data: null
    }
  }
  
  return {
    code: 404,
    message: '评论不存在',
    data: null
  }
})
