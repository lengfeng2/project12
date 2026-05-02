import { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, Table, Tag, Image } from 'antd'
import {
  VideoCameraOutlined,
  EyeOutlined,
  UserOutlined,
  MessageOutlined,
  PlayCircleOutlined,
  LikeOutlined
} from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'
import { getOverviewStats, getVideoTrend, getTopVideos, getAuditStats } from '@/api/report'
import './index.css'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [trendData, setTrendData] = useState([])
  const [topVideos, setTopVideos] = useState([])
  const [auditStats, setAuditStats] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [statsRes, trendRes, topVideosRes, auditRes] = await Promise.all([
        getOverviewStats(),
        getVideoTrend(),
        getTopVideos(),
        getAuditStats()
      ])
      setStats(statsRes.data)
      setTrendData(trendRes.data)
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

    return {
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: ['上传数量', '播放次数']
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
      yAxis: [
        {
          type: 'value',
          name: '上传数量'
        },
        {
          type: 'value',
          name: '播放次数',
          position: 'right'
        }
      ],
      series: [
        {
          name: '上传数量',
          type: 'line',
          smooth: true,
          areaStyle: {},
          data: uploads,
          yAxisIndex: 0
        },
        {
          name: '播放次数',
          type: 'line',
          smooth: true,
          data: views,
          yAxisIndex: 1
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
      legend: {
        orient: 'vertical',
        left: 'left'
      },
      series: [
        {
          type: 'pie',
          radius: '50%',
          data: [
            { value: auditStats.pending, name: '待审核', itemStyle: { color: '#faad14' } },
            { value: auditStats.approved, name: '已通过', itemStyle: { color: '#52c41a' } },
            { value: auditStats.rejected, name: '已驳回', itemStyle: { color: '#ff4d4f' } }
          ],
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        }
      ]
    }
  }

  const topVideoColumns = [
    {
      title: '封面',
      dataIndex: 'cover',
      key: 'cover',
      width: 100,
      render: (cover) => <Image width={80} height={45} src={cover} />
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
      title: '作者',
      dataIndex: 'author',
      key: 'author'
    }
  ]

  return (
    <div className="dashboard-container">
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card loading={loading} className="stat-card">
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
          <Card loading={loading} className="stat-card">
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
          <Card loading={loading} className="stat-card">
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
          <Card loading={loading} className="stat-card">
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
          <Card title="视频上传与播放趋势" loading={loading}>
            <ReactECharts option={getTrendChartOption()} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="审核状态统计" loading={loading}>
            <ReactECharts option={getAuditChartOption()} style={{ height: 350 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24}>
          <Card title="热门视频TOP10" loading={loading}>
            <Table
              columns={topVideoColumns}
              dataSource={topVideos}
              rowKey="id"
              pagination={false}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard
