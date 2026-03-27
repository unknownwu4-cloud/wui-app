/**
 * 云数据库数据服务
 * 统一管理小程序的数据获取，优先从云数据库获取，失败时使用本地备用数据
 */

class DataService {
  constructor() {
    this.db = null;
    this.initDatabase();
  }

  // 初始化数据库连接
  initDatabase() {
    try {
      this.db = wx.cloud.database({});
    } catch (error) {
      console.error('云数据库初始化失败:', error);
    }
  }

  // 通用的数据获取方法
  async getData(collectionName, fallbackData = []) {
    try {
      if (!this.db) {
        throw new Error('云数据库未初始化');
      }

      const cloudData = await this.db.collection(collectionName).get();
      
      if (cloudData.data && cloudData.data.length > 0) {
        console.log(`成功从云数据库加载${collectionName}数据:`, cloudData.data);
        return {
          success: true,
          data: cloudData.data,
          source: 'cloud'
        };
      } else {
        console.log(`云数据库中没有${collectionName}数据，使用本地数据`);
        return {
          success: true,
          data: fallbackData,
          source: 'local'
        };
      }
    } catch (error) {
      console.error(`从云数据库加载${collectionName}数据失败，使用本地数据:`, error);
      return {
        success: false,
        data: fallbackData,
        source: 'local',
        error: error
      };
    }
  }

  // 获取项目信息
  async getProjects() {
    const fallbackData = [
      {
        id: 1,
        title: '项目一：基于大模型的爬虫网页',
        description: '基于大模型的爬虫网页，能够便捷智能地爬取所需信息',
        image: '/image/project1.png'
      },
      {
        id: 2,
        title: '项目二：公司员工管理系统',
        description: '使用MySQL和python开发的公司员工管理系统，实现公司职员的信息管理',
        image: '/image/project2.png'
      },
      {
        id: 3,
        title: '项目三：基于jekyll的外贸订单订货看板',
        description: '基于jekyll开发，实现外卖订单管理和展示',
        image: '/image/project3.png'
      }
    ];

    const result = await this.getData('projectinfo', fallbackData);
    
    if (result.source === 'cloud') {
      // 转换云数据库数据格式以匹配页面需求
      result.data = result.data.map((item, index) => ({
        id: index + 1,
        title: item.title,
        description: item.description,
        image: item.coverimage || `/image/project${index + 1}.png`
      }));
    }
    
    return result;
  }

  // 获取实践经历
  async getExperiences() {
    const fallbackData = [
      {
        id: 1,
        date: '2024.5 - 至今',
        title: '基于大模型的网络爬虫系统',
        description: '负责前端UI设计和初期技术选型以及算法模型优化',
        image: '/image/网络爬虫.png'
      },
      {
        id: 2,
        date: '2024.9 - 2024.12',
        title: '公司员工管理系统',
        description: '独立使用MySQL和python开发公司员工管理系统',
        image: '/image/员工管理.png'
      },
      {
        id: 3,
        date: '2023.8 - 2023.10',
        title: '图书管理系统',
        description: 'Java全程开发图书管理系统',
        image: '/image/图书管理系统.png'
      }
    ];

    return await this.getData('experiences', fallbackData);
  }

  // 获取项目视频
  async getVideos() {
    const fallbackData = [
      {
        id: 1,
        title: 'jekyll外贸看板演示视频',
        url: 'https://www.w3school.com.cn/example/html5/mov_bbb.mp4',
        description: 'jekyll外贸看板界面信息演示'
      }
    ];

    const result = await this.getData('projectvideos', fallbackData);
    
    if (result.source === 'cloud') {
      // 转换云数据库数据格式以匹配页面需求
      result.data = result.data.map((item, index) => ({
        id: index + 1,
        title: item.title,
        url: item.videoURL,
        description: item.description
      }));
    }
    
    return result;
  }

  // 获取轮播图
  async getSwiperImages() {
    const fallbackData = [
      {
        title: 'swiper1',
        imageURL: '/image/swiper1.jpg'
      },
      {
        title: 'swiper2',
        imageURL: '/image/swiper2.jpg'
      },
      {
        title: 'swiper3',
        imageURL: '/image/swiper3.jpg'
      }
    ];

    return await this.getData('swiper', fallbackData);
  }

  // 获取技能数据
  async getSkills() {
    const fallbackData = [
      {
        name: 'python',
        level: 80
      },
      {
        name: '人工智能/机器学习',
        level: 75
      },
      {
        name: 'HTML/网页设计',
        level: 75
      },
      {
        name: 'MySQL',
        level: 75
      }
    ];

    return await this.getData('skills', fallbackData);
  }

  // 获取启动页图片
  async getSplashImages() {
    const fallbackData = [
      {
        title: 'splash1',
        imageURL: '/image/mysplash1.jpg'
      },
      {
        title: 'splash2',
        imageURL: '/image/mysplash2.jpeg'
      },
      {
        title: 'splash3',
        imageURL: '/image/mysplash3.jpeg'
      }
    ];

    return await this.getData('splash', fallbackData);
  }
}

// 创建单例实例
const dataService = new DataService();

module.exports = dataService;
