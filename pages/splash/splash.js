// pages/splash/splash.js

Page({
  data: {
    countdown: 3
  },

  /**
   * 页面的初始数据
   */
  start() {
    wx.switchTab({
      url: '../../pages/page1/page1'
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    // 开始倒计时
    this.startCountdown();
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },
  async loadSplashImages() { // 从云开发数据库读取图片的函数
    const dataService = require('../../utils/dataService.js');
    const result = await dataService.getSplashImages();

    this.setData({
      imageList: result.data
    });

    // 如果数据加载失败，显示提示
    if (!result.success) {
      console.error('启动页图片加载失败，使用本地数据');
    }

    console.log('启动页图片数据:', this.data.imageList);
  },

  startCountdown: function() {
    let count = this.data.countdown;
    const timer = setInterval(() => {
      count--;
      this.setData({
        countdown: count
      });
      
      if (count <= 0) {
        clearInterval(timer);
        this.skipSplash();
      }
    }, 1000);
  },

  skipSplash: function() {
    wx.switchTab({
      url: '/pages/home/home'
    });
  }
})