import request from '@/utils/request'

export const getCommentList = (params) => {
  return request({
    url: '/comments',
    method: 'get',
    params
  })
}

export const getCommentDetail = (id) => {
  return request({
    url: `/comments/${id}`,
    method: 'get'
  })
}

export const updateCommentStatus = (id, status) => {
  return request({
    url: `/comments/${id}/status`,
    method: 'post',
    data: { status }
  })
}

export const deleteComment = (id) => {
  return request({
    url: `/comments/${id}`,
    method: 'delete'
  })
}
