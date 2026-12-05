// 星辰汇活动数据 —— 改活动只改这个文件即可
// time 里的日期请按实际排期修改；joined 为已报名人数（展示用）
const categories = ['全部', '徒步', '露营', '微醺', '饭局', 'AI交流', '副业交流', '匹克球', '骑行'];

const activities = [
  {
    id: 'a1',
    title: '深圳湾徒步 + 海边露营',
    category: '徒步',
    emoji: '🌅',
    gradient: 'linear-gradient(135deg,#1b2452,#3d5a99)',
    dateText: '每周六',
    timeText: '15:30 集合 · 21:00 结束',
    location: '深圳湾公园（日出剧场附近集合）',
    priceText: '费用 AA · 装备可租',
    capacity: 20,
    joined: 12,
    desc: '沿深圳湾绿道徒步 8 公里，看晚霞、扎营、围坐聊天。新人友好，全程慢节奏，不拼体能拼心情。',
    highlights: ['晚霞打卡点领队带路', '露营装备可统一租借', '结束拼餐自由参加']
  },
  {
    id: 'a2',
    title: '梧桐山晨爬 · 登高望远',
    category: '徒步',
    emoji: '⛰️',
    gradient: 'linear-gradient(135deg,#14342b,#2e7d5b)',
    dateText: '每周日',
    timeText: '06:30 开爬 · 10:00 前下山',
    location: '梧桐山北门集合',
    priceText: '免费 · 自带水和早餐',
    capacity: 25,
    joined: 18,
    desc: '早起爬山，躲开正午暴晒。6:30 准时出发是硬纪律，领队压阵控节奏，下山一起吃早餐。',
    highlights: ['日出云海概率高', '领队全程压阵', '下山早餐局']
  },
  {
    id: 'a3',
    title: '微醺小酒局 · 故事之夜',
    category: '微醺',
    emoji: '🍷',
    gradient: 'linear-gradient(135deg,#3a1c4d,#7b3f8c)',
    dateText: '每周二',
    timeText: '20:00 · 23:00',
    location: '南山 · 报名后私信发定位',
    priceText: '人均 80–120 · AA',
    capacity: 12,
    joined: 9,
    desc: '小范围深聊局，一人带一个最近的故事：搞钱的、踩坑的、想不通的，都能聊。酒过三巡，不劝酒。',
    highlights: ['限 12 人深聊', '每期一个主题', '不劝酒，饮料自由']
  },
  {
    id: 'a4',
    title: '饭局 · 这周吃点好的',
    category: '饭局',
    emoji: '🍲',
    gradient: 'linear-gradient(135deg,#5c2e14,#b05e2b)',
    dateText: '每周二',
    timeText: '19:00 · 21:30',
    location: '福田 · 报名后私信发定位',
    priceText: '人均 100 左右 · AA',
    capacity: 10,
    joined: 7,
    desc: '不拼酒不拼单，认真吃顿饭，顺便认识几个聊得来的人。每期换一家店，群主提前踩点。',
    highlights: ['群主踩点选店', '小桌深聊', '新老成员混搭']
  },
  {
    id: 'a5',
    title: 'AI 交流会 · 工具与搞钱',
    category: 'AI交流',
    emoji: '🤖',
    gradient: 'linear-gradient(135deg,#0f2a4a,#1f6f9f)',
    dateText: '每周一',
    timeText: '19:30 · 21:30',
    location: '南山智园 · 报名后私信发定位',
    priceText: '免费 · 带电脑更佳',
    capacity: 20,
    joined: 15,
    desc: 'AI 工具实操 + 落地案例分享：自媒体、电商、办公提效。不讲概念，只讲正在赚钱的用法。',
    highlights: ['现场实操演示', '案例可复盘提问', '资源互换环节']
  },
  {
    id: 'a6',
    title: '副业交流局 · 项目对接',
    category: '副业交流',
    emoji: '💡',
    gradient: 'linear-gradient(135deg,#4a320f,#9f7a1f)',
    dateText: '每周四',
    timeText: '19:30 · 21:30',
    location: '报名后私信发定位',
    priceText: '免费',
    capacity: 16,
    joined: 11,
    desc: '带项目来，带问题来，带资源来。每人 3 分钟介绍自己在做的事，现场找合伙人、找客户、找渠道。',
    highlights: ['项目路演 3 分钟', '资源对接墙', '靠谱项目优先推荐']
  },
  {
    id: 'a7',
    title: '匹克球体验局 · 新手友好',
    category: '匹克球',
    emoji: '🏓',
    gradient: 'linear-gradient(135deg,#274a14,#5b9f1f)',
    dateText: '每周三',
    timeText: '19:00 · 21:00',
    location: '报名后私信发场馆定位',
    priceText: '场地费 AA · 球拍可借',
    capacity: 12,
    joined: 8,
    desc: '零基础也能上手的新兴运动，规则 5 分钟学会。先教学后组队，运动量适中，出汗刚刚好。',
    highlights: ['教练带教学', '球拍免费借', '新手保护局']
  },
  {
    id: 'a8',
    title: '绿道骑行 · 城市慢游',
    category: '骑行',
    emoji: '🚴',
    gradient: 'linear-gradient(135deg,#123a4d,#1f8a9f)',
    dateText: '每周六',
    timeText: '08:00 集合 · 11:00 结束',
    location: '报名后私信发集合点',
    priceText: '免费 · 共享单车可参加',
    capacity: 15,
    joined: 6,
    desc: '沿绿道慢骑 20 公里，中途咖啡补给。共享单车即可参加，不竞速，等齐再走。',
    highlights: ['共享单车可参加', '中途咖啡补给', '全程领队带路']
  }
];

module.exports = { categories, activities };
