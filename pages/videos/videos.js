Page({
  data: {
    videos: []
  },

  onLoad: function() {
    this.loadVideosFromCloud();
  },

  // 从云数据库加载视频数据
  async loadVideosFromCloud() {
    try {
      const db = wx.cloud.database();
      const result = await db.collection('projectvideo').get();
      
      // 处理视频数据，确保URL字段正确
      const videos = result.data.map(video => ({
        ...video,
        url: video.videoURL || video.url // 兼容两种可能的字段名
      }));

      this.setData({
        videos: videos
      });

      // 打印视频数据，用于调试
      console.log('加载的视频数据：', videos);
    } catch (error) {
      console.error('加载视频数据失败：', error);
      wx.showToast({
        title: '数据加载失败',
        icon: 'none',
        duration: 2000
      });
    }
  },

  // 视频播放事件
  onVideoPlay: function(e) {
    console.log('视频开始播放', e);
  },

  // 视频暂停事件
  onVideoPause: function(e) {
    console.log('视频暂停', e);
  },

  // 视频播放结束事件
  onVideoEnded: function(e) {
    console.log('视频播放结束', e);
  },

  // 视频播放错误事件
  onVideoError: function(e) {
    console.error('视频播放错误', e);
    const errorMsg = e.detail.errMsg;
    console.error('错误详情：', errorMsg);
    
    wx.showToast({
      title: '视频加载失败，请检查网络连接',
      icon: 'none',
      duration: 3000
    });
  },

  // 视频开始加载事件
  onVideoLoadStart: function(e) {
    console.log('视频开始加载', e);
  },

  // 视频加载完成事件
  onVideoLoaded: function(e) {
    console.log('视频加载完成', e);
  },

  // 视频缓冲事件
  onVideoWaiting: function(e) {
    console.log('视频缓冲中', e);
    wx.showLoading({
      title: '视频加载中...',
    });
  },

  // 视频播放进度更新事件
  onVideoTimeUpdate: function(e) {
    wx.hideLoading();
    console.log('视频播放进度更新', e);
  }
});