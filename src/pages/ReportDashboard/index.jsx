import { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, Table, Tag, Image, Spin } from 'antd'
import {
  VideoCameraOutlined,
  EyeOutlined,
  UserOutlined,
  MessageOutlined
} from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'
import {
  getOverviewStats,
  getVideoTrend,
  getVideoCategoryStats,
  getUserRegistrationTrend,
  getTopVideos,
  getAuditStats
} from '@/api/report'
import './index.css'

const ReportDashboard = () => {
  const [stats, setStats] = useState(null)
  const [trendData, setTrendData] = useState([])
  const [categoryData, setCategoryData] = useState([])
  const [userTrendData, setUserTrendData] = useState([])
  const [topVideos, setTopVideos] = useState([])
  const [auditStats, setAuditStats] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [statsRes, trendRes, categoryRes, userTrendRes, topVideosRes, auditRes] = await Promise.all([
        getOverviewStats(),
        getVideoTrend(),
        getVideoCategoryStats(),
        getUserRegistrationTrend(),
        getTopVideos(),
        getAuditStats()
      ])
      setStats(statsRes.data)
      setTrendData(trendRes.data)
      setCategoryData(categoryRes.data)
      setUserTrendData(userTrendRes.data)
      setTopVideos(topVideosRes.data)
      setAuditStats(auditRes.data)
    } catch (error) {
      console.error('获取数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const getTrendChartOption = () => {
    const dates = trendData.map(item => item.date.slice(5))
    const uploads = trendData.map(item => item.uploads)
    const views = trendData.map(item => item.views)
    const likes = trendData.map(item => item.likes)

    return {
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: ['上传数量', '播放次数', '点赞数']
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: dates
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '上传数量',
          type: 'line',
          smooth: true,
          areaStyle: { opacity: 0.3 },
          data: uploads
        },
        {
          name: '播放次数',
          type: 'line',
          smooth: true,
          data: views
        },
        {
          name: '点赞数',
          type: 'line',
          smooth: true,
          data: likes
        }
      ]
    }
  }

  const getCategoryChartOption = () => {
    return {
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
      },
      legend: {
        orient: 'vertical',
        left: 'left'
      },
      series: [
        {
          name: '视频分类',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 16,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: categoryData.map(item => ({
            name: item.name,
            value: item.value
          }))
        }
      ]
    }
  }

  const getUserTrendChartOption = () => {
    const dates = userTrendData.map(item => item.date.slice(5))
    const counts = userTrendData.map(item => item.count)

    return {
      tooltip: {
        trigger: 'axis'
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: dates
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '注册人数',
          type: 'bar',
          data: counts,
          itemStyle: {
            color: '#1890ff'
          }
        }
      ]
    }
  }

  const getAuditChartOption = () => {
    if (!auditStats) return {}
    return {
      tooltip: {
        trigger: 'item'
      },
      series: [
        {
          type: 'pie',
          radius: '60%',
          data: [
            { value: auditStats.pending, name: '待审核', itemStyle: { color: '#faad14' } },
            { value: auditStats.approved, name: '已通过', itemStyle: { color: '#52c41a' } },
            { value: auditStats.rejected, name: '已驳回', itemStyle: { color: '#ff4d4f' } }
          ],
          label: {
            show: true,
            formatter: '{b}: {c}'
          }
        }
      ]
    }
  }

  const topVideoColumns = [
    {
      title: '排名',
      key: 'rank',
      width: 80,
      render: (_, __, index) => {
        const rank = index + 1
        let color = '#666'
        if (rank === 1) color = '#ffd700'
        if (rank === 2) color = '#c0c0c0'
        if (rank === 3) color = '#cd7f32'
        return <span style={{ fontWeight: 'bold', color }}>第 {rank} 名</span>
      }
    },
    {
      title: '封面',
      dataIndex: 'cover',
      key: 'cover',
      width: 120,
      render: (cover) => <Image width={100} height={60} src={cover} />
    },
    {
      title: '视频标题',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true
    },
    {
      title: '播放量',
      dataIndex: 'viewCount',
      key: 'viewCount',
      render: (count) => <Tag color="blue">{count.toLocaleString()}</Tag>
    },
    {
      title: '点赞数',
      dataIndex: 'likeCount',
      key: 'likeCount',
      render: (count) => <Tag color="green">{count.toLocaleString()}</Tag>
    },
    {
      title: '评论数',
      dataIndex: 'commentCount',
      key: 'commentCount',
      render: (count) => <Tag color="orange">{count.toLocaleString()}</Tag>
    },
    {
      title: '作者',
      dataIndex: 'author',
      key: 'author',
      width: 100
    }
  ]

  return (
    <div className="report-dashboard-container">
      <Spin spinning={loading}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card className="stat-card">
              <Statistic
                title="视频总数"
                value={stats?.totalVideos || 0}
                prefix={<VideoCameraOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
              <div className="stat-sub">
                今日新增: <Tag color="blue">{stats?.todayVideos || 0}</Tag>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card className="stat-card">
              <Statistic
                title="播放总数"
                value={stats?.totalViews || 0}
                prefix={<EyeOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
              <div className="stat-sub">
                今日播放: <Tag color="green">{stats?.todayViews || 0}</Tag>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card className="stat-card">
              <Statistic
                title="用户总数"
                value={stats?.totalUsers || 0}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#722ed1' }}
              />
              <div className="stat-sub">
                今日新增: <Tag color="purple">{stats?.todayUsers || 0}</Tag>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card className="stat-card">
              <Statistic
                title="评论总数"
                value={stats?.totalComments || 0}
                prefix={<MessageOutlined />}
                valueStyle={{ color: '#fa8c16' }}
              />
              <div className="stat-sub">
                今日新增: <Tag color="orange">{stats?.todayComments || 0}</Tag>
              </div>
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col xs={24} lg={16}>
            <Card title="视频上传与播放趋势（近30天）">
              <ReactECharts option={getTrendChartOption()} style={{ height: 350 }} />
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="审核状态统计">
              <ReactECharts option={getAuditChartOption()} style={{ height: 350 }} />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col xs={24} lg={12}>
            <Card title="视频分类分布">
              <ReactECharts option={getCategoryChartOption()} style={{ height: 350 }} />
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card title="用户注册趋势（近30天）">
              <ReactECharts option={getUserTrendChartOption()} style={{ height: 350 }} />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col xs={24}>
            <Card title="热门视频TOP10">
              <Table
                columns={topVideoColumns}
                dataSource={topVideos}
                rowKey="id"
                pagination={false}
              />
            </Card>
          </Col>
        </Row>
      </Spin>
    </div>
  )
}

export default ReportDashboard
