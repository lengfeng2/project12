import Mock from 'mockjs'

Mock.mock('/api/reports/overview', 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: {
      totalVideos: Mock.Random.integer(1000, 5000),
      todayVideos: Mock.Random.integer(10, 100),
      totalViews: Mock.Random.integer(100000, 1000000),
      todayViews: Mock.Random.integer(1000, 10000),
      totalUsers: Mock.Random.integer(500, 2000),
      todayUsers: Mock.Random.integer(10, 50),
      totalComments: Mock.Random.integer(5000, 20000),
      todayComments: Mock.Random.integer(50, 200)
    }
  }
})

Mock.mock('/api/reports/video-trend', 'get', () => {
  const days = 30
  const data = []
  const now = new Date()
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    data.push({
      date: date.toISOString().split('T')[0],
      uploads: Mock.Random.integer(10, 100),
      views: Mock.Random.integer(1000, 10000),
      likes: Mock.Random.integer(100, 1000),
      comments: Mock.Random.integer(50, 500)
    })
  }
  
  return {
    code: 200,
    message: '获取成功',
    data
  }
})

Mock.mock('/api/reports/video-category', 'get', () => {
  const categories = ['娱乐', '教育', '游戏', '音乐', '科技', '生活', '体育', '新闻', '美食', '旅游']
  
  const data = categories.map(category => ({
    name: category,
    value: Mock.Random.integer(100, 1000),
    views: Mock.Random.integer(10000, 100000)
  }))
  
  return {
    code: 200,
    message: '获取成功',
    data
  }
})

Mock.mock('/api/reports/user-registration', 'get', () => {
  const days = 30
  const data = []
  const now = new Date()
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    data.push({
      date: date.toISOString().split('T')[0],
      count: Mock.Random.integer(5, 50)
    })
  }
  
  return {
    code: 200,
    message: '获取成功',
    data
  }
})

Mock.mock('/api/reports/top-videos', 'get', () => {
  const data = Mock.mock({
    'list|10': [{
      'id|+1': 1,
      'title': '@ctitle(10, 30)',
      'cover': '@image("400x225", "#89CFF0", "#FFF", "视频封面")',
      'viewCount|10000-1000000': 0,
      'likeCount|1000-100000': 0,
      'commentCount|100-10000': 0,
      'author': '@cname',
      'createdAt': '@datetime'
    }]
  }).list
  
  return {
    code: 200,
    message: '获取成功',
    data
  }
})

Mock.mock('/api/reports/audit-stats', 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: {
      pending: Mock.Random.integer(50, 200),
      approved: Mock.Random.integer(1000, 5000),
      rejected: Mock.Random.integer(50, 500)
    }
  }
})
