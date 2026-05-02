import Mock from 'mockjs'

const tagList = Mock.mock({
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

Mock.mock(/\/api\/tags(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const page = parseInt(url.searchParams.get('page') || '1')
  const pageSize = parseInt(url.searchParams.get('pageSize') || '10')
  const keyword = url.searchParams.get('keyword') || ''
  const status = url.searchParams.get('status')
  
  let filteredList = [...tagList]
  
  if (keyword) {
    filteredList = filteredList.filter(tag => 
      tag.name.includes(keyword)
    )
  }
  
  if (status) {
    filteredList = filteredList.filter(tag => tag.status === status)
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

Mock.mock('/api/tags/all', 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: tagList.filter(t => t.status === 'active')
  }
})

Mock.mock('/api/tags', 'post', (options) => {
  const data = JSON.parse(options.body)
  const newTag = {
    id: tagList.length + 1,
    ...data,
    videoCount: 0,
    createdAt: Mock.mock('@datetime'),
    updatedAt: Mock.mock('@datetime')
  }
  tagList.unshift(newTag)
  
  return {
    code: 200,
    message: '创建成功',
    data: newTag
  }
})

Mock.mock(/\/api\/tags\/\d+$/, 'put', (options) => {
  const id = parseInt(options.url.match(/\/api\/tags\/(\d+)/)[1])
  const data = JSON.parse(options.body)
  const index = tagList.findIndex(t => t.id === id)
  
  if (index !== -1) {
    tagList[index] = {
      ...tagList[index],
      ...data,
      updatedAt: Mock.mock('@datetime')
    }
    
    return {
      code: 200,
      message: '更新成功',
      data: tagList[index]
    }
  }
  
  return {
    code: 404,
    message: '标签不存在',
    data: null
  }
})

Mock.mock(/\/api\/tags\/\d+$/, 'delete', (options) => {
  const id = parseInt(options.url.match(/\/api\/tags\/(\d+)/)[1])
  const index = tagList.findIndex(t => t.id === id)
  
  if (index !== -1) {
    tagList.splice(index, 1)
    return {
      code: 200,
      message: '删除成功',
      data: null
    }
  }
  
  return {
    code: 404,
    message: '标签不存在',
    data: null
  }
})
