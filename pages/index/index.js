// index.js 首页
const app = getApp()
const { CATEGORY_NAMES } = require('../../utils/words.js')

// 仅保留 30秒、60秒、120秒、自定义
const TIME_OPTIONS = [
  { value: 30, label: '30秒' },
  { value: 60, label: '60秒' },
  { value: 120, label: '120秒' },
  { value: 'custom', label: '自定义' }
]

// 词库两行，每项含 key / name / icon，WXML 中直接用 item.name、item.icon
const CATEGORY_ROW1 = [
  { key: 'random', name: CATEGORY_NAMES.random, icon: '🎲' },
  { key: 'animal', name: CATEGORY_NAMES.animal, icon: '🐼' },
  { key: 'plant', name: CATEGORY_NAMES.plant, icon: '🎋' }
]
const CATEGORY_ROW2 = [
  { key: 'food', name: CATEGORY_NAMES.food, icon: '🍜' },
  { key: 'daily', name: CATEGORY_NAMES.daily, icon: '📦' },
  { key: 'vehicle', name: CATEGORY_NAMES.vehicle, icon: '🚗' }
]

Page({
  data: {
    emoji: '🎯',
    timeOptions: TIME_OPTIONS,
    selectedTime: 60,
    isCustomTime: false,
    customTimeSeconds: 60,
    categoryRow1: CATEGORY_ROW1,
    categoryRow2: CATEGORY_ROW2,
    selectedCategory: 'random'
  },

  onLoad() {
    const g = app.globalData
    const time = g.gameTime === undefined ? 60 : g.gameTime
    const isCustom = time === undefined ? false : TIME_OPTIONS.every(o => o.value !== time)
    this.setData({
      selectedTime: isCustom ? 'custom' : time,
      isCustomTime: isCustom,
      customTimeSeconds: g.customTimeSeconds || time || 60,
      selectedCategory: g.gameCategory || 'random'
    })
  },

  onTimeSelect(e) {
    const v = e.currentTarget.dataset.value
    if (v === 'custom') {
      this.setData({ selectedTime: 'custom', isCustomTime: true })
      return
    }
    const num = Number(v)
    app.globalData.gameTime = num
    app.globalData.customTimeSeconds = num
    this.setData({ selectedTime: num, isCustomTime: false })
  },

  onCustomTimeInput(e) {
    const val = parseInt(e.detail.value, 10) || 0
    const seconds = Math.max(10, Math.min(600, val))
    app.globalData.gameTime = seconds
    app.globalData.customTimeSeconds = seconds
    this.setData({ customTimeSeconds: seconds })
  },

  onCategorySelect(e) {
    const category = e.currentTarget.dataset.category
    app.globalData.gameCategory = category
    this.setData({ selectedCategory: category })
  },

  onStartGame() {
    const { selectedTime, isCustomTime, customTimeSeconds } = this.data
    const seconds = isCustomTime ? customTimeSeconds : selectedTime
    if (!seconds || seconds < 10) {
      wx.showToast({ title: '请选择至少10秒', icon: 'none' })
      return
    }
    app.globalData.gameTime = seconds
    app.globalData.customTimeSeconds = seconds
    wx.navigateTo({
      url: '/pages/game/game'
    })
  }
})
