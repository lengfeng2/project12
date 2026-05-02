import Mock from 'mockjs'

const categoryList = Mock.mock({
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

Mock.mock(/\/api\/categories(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const page = parseInt(url.searchParams.get('page') || '1')
  const pageSize = parseInt(url.searchParams.get('pageSize') || '10')
  const keyword = url.searchParams.get('keyword') || ''
  const status = url.searchParams.get('status')
  
  let filteredList = [...categoryList]
  
  if (keyword) {
    filteredList = filteredList.filter(category => 
      category.name.includes(keyword)
    )
  }
  
  if (status) {
    filteredList = filteredList.filter(category => category.status === status)
  }
  
  filteredList.sort((a, b) => a.sort - b.sort)
  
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

Mock.mock('/api/categories/all', 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: categoryList.filter(c => c.status === 'active').sort((a, b) => a.sort - b.sort)
  }
})

Mock.mock('/api/categories', 'post', (options) => {
  const data = JSON.parse(options.body)
  const newCategory = {
    id: categoryList.length + 1,
    ...data,
    videoCount: 0,
    createdAt: Mock.mock('@datetime'),
    updatedAt: Mock.mock('@datetime')
  }
  categoryList.unshift(newCategory)
  
  return {
    code: 200,
    message: '创建成功',
    data: newCategory
  }
})

Mock.mock(/\/api\/categories\/\d+$/, 'put', (options) => {
  const id = parseInt(options.url.match(/\/api\/categories\/(\d+)/)[1])
  const data = JSON.parse(options.body)
  const index = categoryList.findIndex(c => c.id === id)
  
  if (index !== -1) {
    categoryList[index] = {
      ...categoryList[index],
      ...data,
      updatedAt: Mock.mock('@datetime')
    }
    
    return {
      code: 200,
      message: '更新成功',
      data: categoryList[index]
    }
  }
  
  return {
    code: 404,
    message: '分类不存在',
    data: null
  }
})

Mock.mock(/\/api\/categories\/\d+$/, 'delete', (options) => {
  const id = parseInt(options.url.match(/\/api\/categories\/(\d+)/)[1])
  const index = categoryList.findIndex(c => c.id === id)
  
  if (index !== -1) {
    categoryList.splice(index, 1)
    return {
      code: 200,
      message: '删除成功',
      data: null
    }
  }
  
  return {
    code: 404,
    message: '分类不存在',
    data: null
  }
})
