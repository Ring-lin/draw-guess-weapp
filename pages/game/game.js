// game.js 游戏页
const app = getApp()
const { getWordsForRound } = require('../../utils/words.js')

Page({
  data: {
    countdown: 60,
    score: 0,
    currentWord: '',
    words: [],
    index: 0,
    timerId: null,
    isEnd: false,
    roundHistory: []
  },

  onLoad() {
    const g = app.globalData
    const totalSeconds = typeof g.gameTime === 'number' ? g.gameTime : 60
    const category = g.gameCategory || 'random'
    const words = getWordsForRound(category, 50)
    if (!words || words.length === 0) {
      wx.showToast({ title: '该分类词库为空', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 1500)
      return
    }
    g.roundHistory = []
    this.setData({
      words,
      currentWord: words[0],
      index: 0,
      countdown: totalSeconds,
      score: 0,
      isEnd: false,
      roundHistory: []
    })
    this.startTimer()
  },

  onUnload() {
    this.clearTimer()
  },

  startTimer() {
    this.clearTimer()
    const timerId = setInterval(() => {
      let countdown = this.data.countdown - 1
      if (countdown <= 0) {
        this.clearTimer()
        this.goResult()
        return
      }
      this.setData({ countdown })
    }, 1000)
    this.setData({ timerId })
  },

  clearTimer() {
    if (this.data.timerId) {
      clearInterval(this.data.timerId)
      this.setData({ timerId: null })
    }
  },

  nextWord() {
    const { words, index } = this.data
    const nextIndex = index + 1
    if (nextIndex >= words.length) {
      this.goResult()
      return
    }
    this.setData({
      index: nextIndex,
      currentWord: words[nextIndex]
    })
  },

  onCorrect() {
    if (this.data.isEnd) return
    const { currentWord, score, roundHistory } = this.data
    const newHistory = roundHistory.concat([{ word: currentWord, result: 'correct' }])
    app.globalData.roundHistory = newHistory
    this.setData({
      score: score + 1,
      roundHistory: newHistory
    })
    this.nextWord()
  },

  onSkip() {
    if (this.data.isEnd) return
    const { currentWord, roundHistory } = this.data
    const newHistory = roundHistory.concat([{ word: currentWord, result: 'skip' }])
    app.globalData.roundHistory = newHistory
    this.setData({ roundHistory: newHistory })
    this.nextWord()
  },

  goResult() {
    if (this.data.isEnd) return
    this.setData({ isEnd: true })
    this.clearTimer()
    const { currentWord, roundHistory } = this.data
    const finalHistory = roundHistory.slice()
    if (currentWord && finalHistory.length < this.data.words.length) {
      finalHistory.push({ word: currentWord, result: 'skip' })
    }
    app.globalData.roundHistory = finalHistory
    wx.redirectTo({
      url: `/pages/result/result?score=${this.data.score}`
    })
  }
})
