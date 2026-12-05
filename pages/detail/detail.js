const { activities } = require('../../utils/data.js');
const store = require('../../utils/store.js');

Page({
  data: {
    act: null
  },

  onLoad(options) {
    this.actId = options.id;
    this.refresh();
  },

  onShow() {
    if (this.actId) this.refresh();
  },

  refresh() {
    const base = activities.find(function (a) { return a.id === this.actId; });
    if (!base) return;
    const joined = base.joined + store.localJoinedCount(base.id);
    this.setData({
      act: Object.assign({}, base, {
        joined: joined,
        left: Math.max(base.capacity - joined, 0),
        full: joined >= base.capacity
      })
    });
  },

  goSignup() {
    if (!this.data.act || this.data.act.full) return;
    wx.navigateTo({ url: '/pages/signup/signup?id=' + this.data.act.id });
  }
});
