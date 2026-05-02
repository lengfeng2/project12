import request from '@/utils/request'

export const getVideoList = (params) => {
  return request({
    url: '/videos',
    method: 'get',
    params
  })
}

export const getVideoDetail = (id) => {
  return request({
    url: `/videos/${id}`,
    method: 'get'
  })
}

export const createVideo = (data) => {
  return request({
    url: '/videos',
    method: 'post',
    data
  })
}

export const updateVideo = (id, data) => {
  return request({
    url: `/videos/${id}`,
    method: 'put',
    data
  })
}

export const deleteVideo = (id) => {
  return request({
    url: `/videos/${id}`,
    method: 'delete'
  })
}

export const batchDeleteVideos = (ids) => {
  return request({
    url: '/videos/batch-delete',
    method: 'post',
    data: { ids }
  })
}

export const auditVideo = (id, data) => {
  return request({
    url: `/videos/${id}/audit`,
    method: 'post',
    data
  })
}
