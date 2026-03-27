//page2.js
const app = getApp()

Page({
  data: {
    projectinfo: []
  },

  onLoad: function (options) {
    this.loadProjectinfo();
  },

  async loadProjectinfo() {
    try {
      const db = wx.cloud.database();
      const result = await db.collection('projectinfo').get();
      
      this.setData({
        projectinfoList: result.data
      });
    } catch (error) {
      console.error('加载项目数据失败：', error);
      wx.showToast({
        title: '数据加载失败',
        icon: 'none',
        duration: 2000
      });
    }
  },

  previewImage: function (e) {
    const current = e.currentTarget.dataset.src;
    wx.previewImage({
      current: current,
      urls: this.data.projectinfo.map(item => item.image)
    });
  },

  gotoViewImage: function (e) {
    // console.log(e.currentTarget.dataset);

    app.globalData.viewImage = e.currentTarget.dataset.coverimage;
    app.globalData.viewTitle = e.currentTarget.dataset.title;
    app.globalData.viewDescription = e.currentTarget.dataset.description;

    console.log(app.globalData);

    //   wx.navigateTo({
    //     url: '../viewImage/viewImage'
    //   })

  }
  //   switchToTab1(){//按钮页面跳转
  //     wx.switchTab({
  //       url: '../page1/page1',
  //     })
  // }
})