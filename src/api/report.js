import request from '@/utils/request'

export const getOverviewStats = () => {
  return request({
    url: '/reports/overview',
    method: 'get'
  })
}

export const getVideoTrend = () => {
  return request({
    url: '/reports/video-trend',
    method: 'get'
  })
}

export const getVideoCategoryStats = () => {
  return request({
    url: '/reports/video-category',
    method: 'get'
  })
}

export const getUserRegistrationTrend = () => {
  return request({
    url: '/reports/user-registration',
    method: 'get'
  })
}

export const getTopVideos = () => {
  return request({
    url: '/reports/top-videos',
    method: 'get'
  })
}

export const getAuditStats = () => {
  return request({
    url: '/reports/audit-stats',
    method: 'get'
  })
}
