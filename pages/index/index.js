// pages/index/index.js
const app = getApp()

Page({
  data: {
    portalUrl: 'https://portal.mubai.top'
  },

  onLoad() {
    console.log('Portal 页面加载')
  },

  onShareAppMessage() {
    return {
      title: 'Mubai Portal - SRE 运维平台',
      path: '/pages/index/index'
    }
  }
})
