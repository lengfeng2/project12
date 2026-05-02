import Mock from 'mockjs'

export const categories = Mock.mock({
  'list|15': [{
    'id|+1': 1,
    'name': '@ctitle(2, 5)',
    'description': '@cparagraph(1, 2)',
    'sort|1-100': 1,
    'status|1': ['active', 'inactive'],
    'videoCount|0-1000': 0,
    'createdAt': '@datetime',
    'updatedAt': '@datetime'
  }]
}).list

export const tags = Mock.mock({
  'list|30': [{
    'id|+1': 1,
    'name': '@ctitle(2, 4)',
    'color': '@color',
    'videoCount|0-500': 0,
    'status|1': ['active', 'inactive'],
    'createdAt': '@datetime',
    'updatedAt': '@datetime'
  }]
}).list

export const users = Mock.mock({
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

export const getRandomCategory = () => {
  return categories[Mock.Random.integer(0, categories.length - 1)]
}

export const getRandomTags = (count) => {
  const tagNames = tags.slice(0, 15).map(t => t.name)
  const result = []
  const numTags = count || Mock.Random.integer(1, 5)
  for (let i = 0; i < numTags; i++) {
    const randomTag = tagNames[Mock.Random.integer(0, tagNames.length - 1)]
    if (!result.includes(randomTag)) {
      result.push(randomTag)
    }
  }
  return result
}

export const getRandomUser = () => {
  return users[Mock.Random.integer(0, users.length - 1)]
}

export const videos = (() => {
  const list = []
  for (let i = 0; i < 50; i++) {
    const category = getRandomCategory()
    const user = getRandomUser()
    list.push({
      id: i + 1,
      title: Mock.mock('@ctitle(10, 30)'),
      description: Mock.mock('@cparagraph(1, 3)'),
      cover: Mock.mock('@image("400x225", "#89CFF0", "#FFF", "视频封面")'),
      url: Mock.mock('@url("https", "video.example.com")'),
      duration: Mock.Random.integer(60, 3600),
      categoryId: category.id,
      categoryName: category.name,
      tags: getRandomTags(),
      status: Mock.Random.pick(['draft', 'pending', 'approved', 'rejected']),
      viewCount: Mock.Random.integer(0, 100000),
      likeCount: Mock.Random.integer(0, 10000),
      commentCount: Mock.Random.integer(0, 1000),
      author: user.name,
      authorId: user.id,
      createdAt: Mock.mock('@datetime'),
      updatedAt: Mock.mock('@datetime')
    })
  }
  return list
})()

export const comments = Mock.mock({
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

export const logs = Mock.mock({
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
