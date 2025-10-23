const app = getApp()
const utils = require('../../utils/util.js')

Page({
  data: {
    draft: '',
    posts: [
      // 初始本地示例
      { id: 1, content: '欢迎来到社区！', time: utils.formatTime(new Date()), user: {} }
    ]
  },
  onLoad() {
    if (app.globalData.userInfo) {
      this.setData({ user: app.globalData.userInfo })
    }
  },
  onDraftChange(e) {
    this.setData({ draft: e.detail.value })
  },
  createPost(e) {
    const content = this.data.draft.trim()
    if (!content) {
      wx.showToast({ title: '内容不能为空', icon: 'none' })
      return
    }
    const user = app.globalData.userInfo || {}
    const newPost = {
      id: Date.now(),
      content,
      time: utils.formatTime(new Date()),
      user
    }
    const posts = [newPost, ...this.data.posts]
    this.setData({ posts, draft: '' })
    wx.showToast({ title: '已发布', icon: 'success' })
  }
})
