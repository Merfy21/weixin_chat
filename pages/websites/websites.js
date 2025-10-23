const app = getApp()

Page({
  data: {
    sites: [
      { name: '微信小程序文档', url: 'https://developers.weixin.qq.com/miniprogram/dev/framework/' },
      { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
      { name: 'GitHub', url: 'https://github.com/' },
      { name: 'Stack Overflow', url: 'https://stackoverflow.com/' }
    ]
  },
  openSite(e) {
    const { url } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/webview/webview?url=${encodeURIComponent(url)}`
    })
  }
})
