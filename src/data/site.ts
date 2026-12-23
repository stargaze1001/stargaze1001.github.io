export type Work = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  symbol: string;
  cover: string;
  summary: {
    what: string;
    who: string;
    how: string;
  };
  author: {
    name: string;
    initials: string;
    identity: string;
    bio: string;
  };
  comments: {
    name: string;
    initials: string;
    time: string;
    content: string;
  }[];
  links: {
    live: string;
  };
};

const demoAuthor = {
  name: '小满',
  initials: '满',
  identity: '瓜沥居民 · 社区共创参与者',
  bio: '喜欢观察身边的小问题，再用轻松、好用的方式把想法做出来。',
};

const demoComments = [
  {
    name: '阿宁',
    initials: '宁',
    time: '2 天前',
    content: '这个想法很贴近日常，已经转给家里的长辈试用。',
  },
  {
    name: '木木',
    initials: '木',
    time: '昨天',
    content: '步骤写得很清楚，希望后续还能看到更多瓜沥本地点位。',
  },
];

export const works: Work[] = [
  {
    slug: '瓜沥垃圾分类小程序-a3f2b1c',
    title: '瓜沥垃圾分类小程序',
    shortTitle: '垃圾分类',
    category: '社区工具',
    symbol: '分',
    cover: 'cover-coral',
    summary: {
      what: '把容易混淆的垃圾分类问题，做成一查就懂的小工具。',
      who: '给刚开始参与垃圾分类的居民和家里长辈使用。',
      how: '输入物品名称即可看到投放建议，也可以收藏每周提醒。',
    },
    author: demoAuthor,
    comments: demoComments,
    links: { live: 'https://example.com/recycling' },
  },
  {
    slug: '老街声音散步地图-b7d4e92',
    title: '老街声音散步地图',
    shortTitle: '声音散步',
    category: '地方记忆',
    symbol: '声',
    cover: 'cover-green',
    summary: {
      what: '把老街里的叫卖声、脚步声和水声，标在一张可以一起听的散步地图上。',
      who: '给想慢慢认识瓜沥的人，也给离开家乡很久的人。',
      how: '打开地图选择一处声音，沿着虚线步行即可收听对应片段。',
    },
    author: demoAuthor,
    comments: demoComments,
    links: { live: 'https://example.com/sound-walk' },
  },
  {
    slug: '周末搭子活动板-c8e1a60',
    title: '周末搭子活动板',
    shortTitle: '周末搭子',
    category: '邻里连接',
    symbol: '约',
    cover: 'cover-blue',
    summary: {
      what: '一块只展示周末小活动的轻量信息板，帮临时起意的邻居找到搭子。',
      who: '给想运动、看展、带娃出门，却少一个同行者的本地居民。',
      how: '按时间和兴趣查看活动，再通过发起人留下的公开方式联系。',
    },
    author: demoAuthor,
    comments: demoComments,
    links: { live: 'https://example.com/weekend' },
  },
  {
    slug: '奶奶的拿手菜菜单-d2f9b47',
    title: '奶奶的拿手菜菜单',
    shortTitle: '拿手菜',
    category: '家庭记忆',
    symbol: '味',
    cover: 'cover-yellow',
    summary: {
      what: '把口头传承的家常做法整理成有步骤、有声音的电子菜谱。',
      who: '给想念家里味道的年轻人，也希望帮助长辈留下自己的手艺。',
      how: '按照采买清单和语音步骤完成一道菜，并把成品照片放进家庭相册。',
    },
    author: demoAuthor,
    comments: demoComments,
    links: { live: 'https://example.com/recipes' },
  },
  {
    slug: '小镇青年作品周报-e6a3c81',
    title: '小镇青年作品周报',
    shortTitle: '作品周报',
    category: '内容共创',
    symbol: '刊',
    cover: 'cover-purple',
    summary: {
      what: '每周收集一次本地年轻人的新作品，用三句话讲清它为什么值得看。',
      who: '给想了解小城新鲜事的居民，也给正在寻找同伴的创作者。',
      how: '浏览本周目录，选择感兴趣的作品进入详情，并转发给合适的人。',
    },
    author: demoAuthor,
    comments: demoComments,
    links: { live: 'https://example.com/weekly' },
  },
  {
    slug: '雨天遛娃路线册-f4b0d29',
    title: '雨天遛娃路线册',
    shortTitle: '雨天遛娃',
    category: '生活指南',
    symbol: '雨',
    cover: 'cover-mint',
    summary: {
      what: '整理镇域内适合雨天短暂停留的室内点位，并给出顺路组合。',
      who: '给在下雨天需要安排半日活动空间的家长和照护者。',
      how: '选择出发位置和可接受路程，查看一条有遮雨提醒的半日路线。',
    },
    author: demoAuthor,
    comments: demoComments,
    links: { live: 'https://example.com/rainy-day' },
  },
];

export const featuredWorks = works.slice(0, 6);
