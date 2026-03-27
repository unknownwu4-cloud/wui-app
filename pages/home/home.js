Page({
  data: {
    swiperImages: []
  },

  onLoad: function() {
    this.loadSwiperFromCloud();
  },

  // 从云数据库加载轮播图数据
  async loadSwiperFromCloud() {
    try {
      const db = wx.cloud.database();
      const result = await db.collection('swiper').get();
      
      // 处理轮播图数据
      const swiperImages = result.data.map(item => ({
        title: item.title,
        imageURL: item.imageURL || item.url // 兼容两种可能的字段名
      }));

      this.setData({
        swiperImages: swiperImages
      });

      console.log('加载的轮播图数据：', swiperImages);
    } catch (error) {
      console.error('加载轮播图数据失败：', error);
      wx.showToast({
        title: '数据加载失败',
        icon: 'none',
        duration: 2000
      });
    }
  },

  navigateToProjects: function() {
    wx.switchTab({
      url: '/pages/projects/projects'
    });
  },

  navigateToVideos: function() {
    wx.switchTab({
      url: '/pages/videos/videos'
    });
  },

  navigateToExperience: function() {
    wx.switchTab({
      url: '/pages/experience/experience'
    });
  }
}); 