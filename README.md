# Mubai Portal 微信小程序

SRE 运维平台微信小程序，通过 WebView 嵌入 Portal H5 页面。

## 项目结构

```
mubai-portal-miniprogram/
├── app.js                 # 小程序入口
├── app.json               # 小程序配置
├── app.wxss               # 全局样式
├── project.config.json    # 项目配置
├── sitemap.json           # 站点地图
└── pages/
    └── index/
        ├── index.wxml     # 页面结构
        ├── index.js       # 页面逻辑
        ├── index.wxss     # 页面样式
        └── index.json     # 页面配置
```

## 使用步骤

### 1. 注册微信小程序账号

访问 https://mp.weixin.qq.com/ 注册小程序账号：

1. 点击右上角"立即注册"
2. 选择"小程序"
3. 填写邮箱、密码等信息
4. 完成邮箱验证
5. 填写主体信息（个人/企业）
6. 完成注册

### 2. 获取 AppID

登录小程序后台：
- 进入"开发" → "开发管理" → "开发设置"
- 复制"开发者 ID"中的 **AppID(小程序 ID)**

### 3. 配置项目

修改 `project.config.json`：
```json
{
  "appid": "你的 AppID"  // 替换这里
}
```

### 4. 配置业务域名

在小程序后台配置业务域名：
- 进入"开发" → "开发管理" → "开发设置" → "业务域名"
- 添加：`portal.mubai.top`
- 下载校验文件，上传到 Portal 服务器根目录

### 5. 下载开发者工具

下载地址：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html

### 6. 导入项目

1. 打开微信开发者工具
2. 点击"导入项目"
3. 选择本项目目录
4. 填入 AppID
5. 点击"导入"

### 7. 预览和发布

1. 点击"预览"扫描二维码在手机上测试
2. 测试通过后点击"上传"
3. 在小程序后台提交审核
4. 审核通过后发布

## 功能说明

小程序通过 `<web-view>` 组件直接加载 Portal H5 页面，所有功能与网页版完全一致：

- ✅ 首页 Dashboard
- ✅ 监控中心
- ✅ 虚拟机管理
- ✅ 数据库管理
- ✅ 需求管理
- ✅ 版本记录
- ✅ 运维中心（Jenkins/测试/知识管理）
- ✅ 系统管理

## 注意事项

1. **WebView 限制**：小程序内无法调用微信原生 API（如扫码、推送）
2. **域名要求**：必须使用 HTTPS 协议
3. **域名备案**：portal.mubai.top 需要已备案
4. **登录态**：首次使用需要在 WebView 内登录

## 后续优化

如需原生小程序体验，可考虑：
- uni-app 方案（Vue3 语法，编译成小程序）
- Taro 方案（React/Vue 语法，编译成小程序）
- 原生小程序开发

---

**当前版本**: v1.0.0  
**更新日期**: 2026-08-25
