// 报名记录存储（本地演示版）
// 说明：本版报名数据保存在用户手机本地，适合先跑通流程；
// 正式上线接微信云开发后，群主即可在云端看到全部报名名单。
const KEY = 'xch_signups';

function getSignups() {
  try {
    return wx.getStorageSync(KEY) || [];
  } catch (e) {
    return [];
  }
}

function addSignup(signup) {
  const list = getSignups();
  list.unshift(signup);
  wx.setStorageSync(KEY, list);
  return list;
}

function removeSignup(id) {
  const list = getSignups().filter(function (s) { return s.id !== id; });
  wx.setStorageSync(KEY, list);
  return list;
}

// 统计某活动通过本机新增的报名人数
function localJoinedCount(activityId) {
  return getSignups()
    .filter(function (s) { return s.activityId === activityId; })
    .reduce(function (sum, s) { return sum + (s.count || 1); }, 0);
}

module.exports = { getSignups, addSignup, removeSignup, localJoinedCount };
