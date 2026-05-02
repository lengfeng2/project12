import request from '@/utils/request'

export const getCategoryList = (params) => {
  return request({
    url: '/categories',
    method: 'get',
    params
  })
}

export const getAllCategories = () => {
  return request({
    url: '/categories/all',
    method: 'get'
  })
}

export const createCategory = (data) => {
  return request({
    url: '/categories',
    method: 'post',
    data
  })
}

export const updateCategory = (id, data) => {
  return request({
    url: `/categories/${id}`,
    method: 'put',
    data
  })
}

export const deleteCategory = (id) => {
  return request({
    url: `/categories/${id}`,
    method: 'delete'
  })
}
