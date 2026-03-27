Page({
  data: {
    skills: []
  },

  onLoad: function() {
    this.loadSkillsFromCloud();
  },

  // 从云数据库加载技能数据
  async loadSkillsFromCloud() {
    try {
      const db = wx.cloud.database();
      const result = await db.collection('skills').get();
      
      this.setData({
        skills: result.data
      });
    } catch (error) {
      console.error('加载技能数据失败：', error);
      wx.showToast({
        title: '数据加载失败',
        icon: 'none',
        duration: 2000
      });
    }
  }
})