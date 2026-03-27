Page({
  data: {
    experiences: []
  },

  onLoad: function() {
    this.loadExperiencesFromCloud();
  },

  // 从云数据库加载经历数据
  async loadExperiencesFromCloud() {
    try {
      const db = wx.cloud.database();
      const result = await db.collection('experiences').get();
      
      this.setData({
        experiences: result.data
      });
    } catch (error) {
      console.error('加载实践经历数据失败：', error);
      wx.showToast({
        title: '数据加载失败',
        icon: 'none',
        duration: 2000
      });
    }
  },
  gotoViewImage: function (e) {
    // console.log(e.currentTarget.dataset);
    app.globalData.viewDate = e.currentTarget.dataset.date;
    app.globalData.viewImage = e.currentTarget.dataset.image;
    app.globalData.viewTitle = e.currentTarget.dataset.title;
    app.globalData.viewDescription = e.currentTarget.dataset.description;

    console.log(app.globalData);

    //   wx.navigateTo({
    //     url: '../viewImage/viewImage'
    //   })

  }

})