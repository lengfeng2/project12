import request from '@/utils/request'

export const getLogList = (params) => {
  return request({
    url: '/logs',
    method: 'get',
    params
  })
}

export const getLogDetail = (id) => {
  return request({
    url: `/logs/${id}`,
    method: 'get'
  })
}
