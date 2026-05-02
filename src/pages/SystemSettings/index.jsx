import { useState } from 'react'
import {
  Card,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  Button,
  message,
  Space,
  Divider,
  Row,
  Col,
  Upload,
  Image,
  Tabs
} from 'antd'
import {
  UploadOutlined,
  SaveOutlined,
  ReloadOutlined
} from '@ant-design/icons'

const { TabPane } = Tabs
const { TextArea } = Input

const SystemSettings = () => {
  const [form] = Form.useForm()
  const [uploadForm] = Form.useForm()
  const [auditForm] = Form.useForm()
  const [securityForm] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [logoFileList, setLogoFileList] = useState([])
  const [faviconFileList, setFaviconFileList] = useState([])

  const handleSaveBasic = async (values) => {
    setLoading(true)
    try {
      message.success('保存成功')
    } catch (error) {
      console.error('保存失败:', error)
      message.error('保存失败')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveUpload = async (values) => {
    setLoading(true)
    try {
      message.success('保存成功')
    } catch (error) {
      console.error('保存失败:', error)
      message.error('保存失败')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveAudit = async (values) => {
    setLoading(true)
    try {
      message.success('保存成功')
    } catch (error) {
      console.error('保存失败:', error)
      message.error('保存失败')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSecurity = async (values) => {
    setLoading(true)
    try {
      message.success('保存成功')
    } catch (error) {
      console.error('保存失败:', error)
      message.error('保存失败')
    } finally {
      setLoading(false)
    }
  }

  const handleCustomUpload = (options, setFileList, fieldName) => {
    const { onSuccess, file, onError } = options
    const reader = new FileReader()
    reader.addEventListener('load', () => {
      const base64 = reader.result
      const newFileList = [
        {
          uid: file.uid || '-1',
          name: file.name,
          status: 'done',
          url: base64
        }
      ]
      setFileList(newFileList)
      form.setFieldValue(fieldName, base64)
      onSuccess({ url: base64 })
      message.success('上传成功')
    })
    reader.addEventListener('error', () => {
      onError(new Error('读取文件失败'))
      message.error('上传失败')
    })
    reader.readAsDataURL(file)
  }

  const handleLogoChange = (info) => {
    const { fileList } = info
    setLogoFileList(fileList)
    if (fileList.length === 0) {
      form.setFieldValue('siteLogo', '')
    }
  }

  const handleFaviconChange = (info) => {
    const { fileList } = info
    setFaviconFileList(fileList)
    if (fileList.length === 0) {
      form.setFieldValue('siteFavicon', '')
    }
  }

  return (
    <div className="system-settings-container">
      <Card>
        <Tabs defaultActiveKey="1">
          <TabPane tab="基本设置" key="1">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSaveBasic}
              initialValues={{
                siteName: '视频内容管理平台',
                siteDescription: '专业的视频内容管理解决方案',
                siteKeywords: '视频,管理,平台',
                siteLogo: '',
                siteFavicon: '',
                contactEmail: 'contact@example.com',
                icpRecord: '京ICP备12345678号'
              }}
            >
              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Form.Item
                    name="siteName"
                    label="网站名称"
                    rules={[{ required: true, message: '请输入网站名称' }]}
                  >
                    <Input placeholder="请输入网站名称" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item
                    name="contactEmail"
                    label="联系邮箱"
                    rules={[
                      { required: true, message: '请输入联系邮箱' },
                      { type: 'email', message: '请输入正确的邮箱格式' }
                    ]}
                  >
                    <Input placeholder="请输入联系邮箱" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="siteDescription" label="网站描述">
                    <TextArea rows={3} placeholder="请输入网站描述" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="siteKeywords" label="网站关键词">
                    <TextArea rows={3} placeholder="请输入网站关键词，多个关键词用逗号分隔" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="icpRecord" label="ICP备案号">
                    <Input placeholder="请输入ICP备案号" />
                  </Form.Item>
                </Col>
              </Row>
              <Divider />
              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Form.Item name="siteLogo" label="网站Logo">
                    <Upload
                      listType="picture"
                      maxCount={1}
                      fileList={logoFileList}
                      beforeUpload={() => false}
                      onChange={handleLogoChange}
                      customRequest={(options) => handleCustomUpload(options, setLogoFileList, 'siteLogo')}
                    >
                      {logoFileList.length === 0 && (
                        <Button icon={<UploadOutlined />}>上传Logo</Button>
                      )}
                    </Upload>
                    <div style={{ marginTop: 8, color: '#666', fontSize: 12 }}>
                      建议尺寸：200 x 60 像素
                    </div>
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="siteFavicon" label="网站图标">
                    <Upload
                      listType="picture"
                      maxCount={1}
                      fileList={faviconFileList}
                      beforeUpload={() => false}
                      onChange={handleFaviconChange}
                      customRequest={(options) => handleCustomUpload(options, setFaviconFileList, 'siteFavicon')}
                    >
                      {faviconFileList.length === 0 && (
                        <Button icon={<UploadOutlined />}>上传图标</Button>
                      )}
                    </Upload>
                    <div style={{ marginTop: 8, color: '#666', fontSize: 12 }}>
                      建议尺寸：32 x 32 像素，格式为.ico
                    </div>
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                    保存设置
                  </Button>
                  <Button icon={<ReloadOutlined />} onClick={() => form.resetFields()}>
                    重置
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </TabPane>

          <TabPane tab="上传设置" key="2">
            <Form
              form={uploadForm}
              layout="vertical"
              onFinish={handleSaveUpload}
              initialValues={{
                maxVideoSize: 500,
                maxImageSize: 10,
                allowedVideoTypes: ['mp4', 'avi', 'mov', 'wmv', 'flv'],
                allowedImageTypes: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
                uploadChunkSize: 5,
                enableWatermark: true,
                watermarkText: '视频管理平台',
                watermarkPosition: 'bottomRight'
              }}
            >
              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Form.Item
                    name="maxVideoSize"
                    label="最大视频文件大小(MB)"
                    rules={[{ required: true, message: '请输入最大视频文件大小' }]}
                  >
                    <InputNumber min={1} max={2048} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item
                    name="maxImageSize"
                    label="最大图片文件大小(MB)"
                    rules={[{ required: true, message: '请输入最大图片文件大小' }]}
                  >
                    <InputNumber min={1} max={100} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item
                    name="uploadChunkSize"
                    label="分片上传大小(MB)"
                    rules={[{ required: true, message: '请输入分片上传大小' }]}
                  >
                    <InputNumber min={1} max={50} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
              </Row>
              <Divider />
              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Form.Item name="allowedVideoTypes" label="允许的视频格式">
                    <Select mode="multiple" placeholder="请选择允许的视频格式">
                      <Select.Option value="mp4">MP4</Select.Option>
                      <Select.Option value="avi">AVI</Select.Option>
                      <Select.Option value="mov">MOV</Select.Option>
                      <Select.Option value="wmv">WMV</Select.Option>
                      <Select.Option value="flv">FLV</Select.Option>
                      <Select.Option value="mkv">MKV</Select.Option>
                      <Select.Option value="webm">WebM</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="allowedImageTypes" label="允许的图片格式">
                    <Select mode="multiple" placeholder="请选择允许的图片格式">
                      <Select.Option value="jpg">JPG</Select.Option>
                      <Select.Option value="jpeg">JPEG</Select.Option>
                      <Select.Option value="png">PNG</Select.Option>
                      <Select.Option value="gif">GIF</Select.Option>
                      <Select.Option value="webp">WebP</Select.Option>
                      <Select.Option value="bmp">BMP</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <Divider />
              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Form.Item name="enableWatermark" label="启用水印" valuePropName="checked">
                    <Switch />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="watermarkText" label="水印文字">
                    <Input placeholder="请输入水印文字" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="watermarkPosition" label="水印位置">
                    <Select placeholder="请选择水印位置">
                      <Select.Option value="topLeft">左上角</Select.Option>
                      <Select.Option value="topRight">右上角</Select.Option>
                      <Select.Option value="bottomLeft">左下角</Select.Option>
                      <Select.Option value="bottomRight">右下角</Select.Option>
                      <Select.Option value="center">居中</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                    保存设置
                  </Button>
                  <Button icon={<ReloadOutlined />} onClick={() => uploadForm.resetFields()}>
                    重置
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </TabPane>

          <TabPane tab="审核设置" key="3">
            <Form
              form={auditForm}
              layout="vertical"
              onFinish={handleSaveAudit}
              initialValues={{
                enableVideoAudit: true,
                enableCommentAudit: false,
                autoAuditLevel: 'medium',
                sensitiveKeywords: ['违禁词1', '违禁词2', '违禁词3'],
                enableSensitiveFilter: true
              }}
            >
              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Form.Item name="enableVideoAudit" label="视频审核开关" valuePropName="checked">
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="enableCommentAudit" label="评论审核开关" valuePropName="checked">
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="enableSensitiveFilter" label="敏感词过滤" valuePropName="checked">
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="autoAuditLevel" label="自动审核级别">
                    <Select placeholder="请选择自动审核级别">
                      <Select.Option value="strict">严格</Select.Option>
                      <Select.Option value="medium">中等</Select.Option>
                      <Select.Option value="loose">宽松</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24}>
                  <Form.Item name="sensitiveKeywords" label="敏感词列表">
                    <Select
                      mode="tags"
                      style={{ width: '100%' }}
                      placeholder="请输入敏感词，按回车添加"
                      tokenSeparators={[',']}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                    保存设置
                  </Button>
                  <Button icon={<ReloadOutlined />} onClick={() => auditForm.resetFields()}>
                    重置
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </TabPane>

          <TabPane tab="安全设置" key="4">
            <Form
              form={securityForm}
              layout="vertical"
              onFinish={handleSaveSecurity}
              initialValues={{
                sessionTimeout: 30,
                maxLoginAttempts: 5,
                lockDuration: 30,
                enableTwoFactor: false,
                enableIPWhitelist: false,
                ipWhitelist: [],
                enableOperationLog: true,
                logRetentionDays: 90
              }}
            >
              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Form.Item
                    name="sessionTimeout"
                    label="会话超时时间(分钟)"
                    rules={[{ required: true, message: '请输入会话超时时间' }]}
                  >
                    <InputNumber min={5} max={1440} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item
                    name="maxLoginAttempts"
                    label="最大登录尝试次数"
                    rules={[{ required: true, message: '请输入最大登录尝试次数' }]}
                  >
                    <InputNumber min={1} max={20} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item
                    name="lockDuration"
                    label="账户锁定时长(分钟)"
                    rules={[{ required: true, message: '请输入账户锁定时长' }]}
                  >
                    <InputNumber min={1} max={1440} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item
                    name="logRetentionDays"
                    label="日志保留天数"
                    rules={[{ required: true, message: '请输入日志保留天数' }]}
                  >
                    <InputNumber min={7} max={365} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
              </Row>
              <Divider />
              <Row gutter={24}>
                <Col xs={24} lg={12}>
                  <Form.Item name="enableTwoFactor" label="双因素认证" valuePropName="checked">
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="enableIPWhitelist" label="IP白名单" valuePropName="checked">
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={12}>
                  <Form.Item name="enableOperationLog" label="操作日志" valuePropName="checked">
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                    保存设置
                  </Button>
                  <Button icon={<ReloadOutlined />} onClick={() => securityForm.resetFields()}>
                    重置
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  )
}

export default SystemSettings
