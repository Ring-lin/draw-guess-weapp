// result.js 结果页
const app = getApp()

Page({
  data: {
    score: 0,
    comment: '',
    roundHistory: []
  },

  onLoad(options) {
    const score = parseInt(options.score, 10) || 0
    const comment = score >= 10 ? '太厉害了！' : score >= 5 ? '不错哦！' : '再试一次～'
    const roundHistory = app.globalData.roundHistory || []
    this.setData({ score, comment, roundHistory })
  },

  onPlayAgain() {
    wx.redirectTo({
      url: '/pages/game/game'
    })
  },

  onBackHome() {
    wx.redirectTo({
      url: '/pages/index/index'
    })
  }
})
