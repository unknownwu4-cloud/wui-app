//app.js
App({
  onLaunch: function () {
    wx.cloud.init({
      env: 'cloud1-6g6fb3tga9594c0b', // 从云开发管理界面中复制环境ID
      traceUser: true
    })
    
    // 如果之前访问过就跳过splash
    /*
    if (logs.length > 1) {
      wx.switchTab({
        url: '../../pages/index/index',
      })
    } else {
    */
   // 进入Splash页
    wx.redirectTo({
      url: '../../pages/splash/splash',
    })
    /*
    }
    */

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })
    // 获取用户信息
    wx.getSetting({
      success: res => {
        if (res.authSetting['scope.userInfo']) {
          // 已经授权，可以直接调用 getUserInfo 获取头像昵称，不会弹框
          wx.getUserInfo({
            success: res => {
              // 可以将 res 发送给后台解码出 unionId
              this.globalData.userInfo = res.userInfo

              // 由于 getUserInfo 是网络请求，可能会在 Page.onLoad 之后才返回
              // 所以此处加入 callback 以防止这种情况
              if (this.userInfoReadyCallback) {
                this.userInfoReadyCallback(res)
              }
            }
          })
        }
      }
    })
  },
  globalData: {

  },
  // 整个小程序的全局变量。
  globalData: {
    userInfo: null,
    viewTitle: '',
    viewDesc: '',
    viewImageURL: ''
  }
})