import Mock from 'mockjs'

const videoList = Mock.mock({
  'list|50': [{
    'id|+1': 1,
    'title': '@ctitle(10, 30)',
    'description': '@cparagraph(1, 3)',
    'cover': '@image("400x225", "#89CFF0", "#FFF", "视频封面")',
    'url': '@url("https", "video.example.com")',
    'duration|60-3600': 1,
    'categoryId|1-10': 1,
    'categoryName': '@ctitle(2, 5)',
    'tags|1-5': ['@ctitle(2, 4)'],
    'status|1': ['draft', 'pending', 'approved', 'rejected'],
    'viewCount|0-100000': 0,
    'likeCount|0-10000': 0,
    'commentCount|0-1000': 0,
    'author': '@cname',
    'authorId|1-20': 1,
    'createdAt': '@datetime',
    'updatedAt': '@datetime'
  }]
}).list

Mock.mock(/\/api\/videos(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const page = parseInt(url.searchParams.get('page') || '1')
  const pageSize = parseInt(url.searchParams.get('pageSize') || '10')
  const keyword = url.searchParams.get('keyword') || ''
  const categoryId = url.searchParams.get('categoryId')
  const status = url.searchParams.get('status')
  
  let filteredList = [...videoList]
  
  if (keyword) {
    filteredList = filteredList.filter(video => 
      video.title.includes(keyword) || video.description.includes(keyword)
    )
  }
  
  if (categoryId) {
    filteredList = filteredList.filter(video => video.categoryId === parseInt(categoryId))
  }
  
  if (status) {
    filteredList = filteredList.filter(video => video.status === status)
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

Mock.mock(/\/api\/videos\/\d+$/, 'get', (options) => {
  const id = parseInt(options.url.match(/\/api\/videos\/(\d+)/)[1])
  const video = videoList.find(v => v.id === id)
  
  if (video) {
    return {
      code: 200,
      message: '获取成功',
      data: video
    }
  }
  
  return {
    code: 404,
    message: '视频不存在',
    data: null
  }
})

Mock.mock('/api/videos', 'post', (options) => {
  const data = JSON.parse(options.body)
  const newVideo = {
    id: videoList.length + 1,
    ...data,
    viewCount: 0,
    likeCount: 0,
    commentCount: 0,
    createdAt: Mock.mock('@datetime'),
    updatedAt: Mock.mock('@datetime')
  }
  videoList.unshift(newVideo)
  
  return {
    code: 200,
    message: '创建成功',
    data: newVideo
  }
})

Mock.mock(/\/api\/videos\/\d+$/, 'put', (options) => {
  const id = parseInt(options.url.match(/\/api\/videos\/(\d+)/)[1])
  const data = JSON.parse(options.body)
  const index = videoList.findIndex(v => v.id === id)
  
  if (index !== -1) {
    videoList[index] = {
      ...videoList[index],
      ...data,
      updatedAt: Mock.mock('@datetime')
    }
    
    return {
      code: 200,
      message: '更新成功',
      data: videoList[index]
    }
  }
  
  return {
    code: 404,
    message: '视频不存在',
    data: null
  }
})

Mock.mock(/\/api\/videos\/\d+$/, 'delete', (options) => {
  const id = parseInt(options.url.match(/\/api\/videos\/(\d+)/)[1])
  const index = videoList.findIndex(v => v.id === id)
  
  if (index !== -1) {
    videoList.splice(index, 1)
    return {
      code: 200,
      message: '删除成功',
      data: null
    }
  }
  
  return {
    code: 404,
    message: '视频不存在',
    data: null
  }
})

Mock.mock(/\/api\/videos\/\d+\/audit$/, 'post', (options) => {
  const id = parseInt(options.url.match(/\/api\/videos\/(\d+)\/audit/)[1])
  const { status, reason } = JSON.parse(options.body)
  const index = videoList.findIndex(v => v.id === id)
  
  if (index !== -1) {
    videoList[index].status = status
    videoList[index].auditReason = reason
    videoList[index].updatedAt = Mock.mock('@datetime')
    
    return {
      code: 200,
      message: '审核完成',
      data: videoList[index]
    }
  }
  
  return {
    code: 404,
    message: '视频不存在',
    data: null
  }
})

Mock.mock(/\/api\/videos\/batch-delete$/, 'post', (options) => {
  const { ids } = JSON.parse(options.body)
  ids.forEach(id => {
    const index = videoList.findIndex(v => v.id === id)
    if (index !== -1) {
      videoList.splice(index, 1)
    }
  })
  
  return {
    code: 200,
    message: '批量删除成功',
    data: null
  }
})
