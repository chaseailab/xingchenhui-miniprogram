const store = require('../../utils/store.js');

Page({
  data: {
    signups: [],
    ownerWechat: ''
  },

  onLoad() {
    const app = getApp();
    this.setData({ ownerWechat: app.globalData.ownerWechat });
  },

  onShow() {
    this.setData({ signups: store.getSignups() });
  },

  cancel(e) {
    const id = e.currentTarget.dataset.id;
    const self = this;
    wx.showModal({
      title: '取消报名？',
      content: '取消后名额会释放给其他人。',
      confirmText: '确认取消',
      success: function (res) {
        if (res.confirm) {
          self.setData({ signups: store.removeSignup(id) });
          wx.showToast({ title: '已取消', icon: 'success' });
        }
      }
    });
  },

  copyWechat() {
    const w = this.data.ownerWechat;
    if (!w || w.indexOf('[') === 0) {
      wx.showToast({ title: '群主微信号待更新', icon: 'none' });
      return;
    }
    wx.setClipboardData({ data: w });
  },

  goHome() {
    wx.switchTab({ url: '/pages/index/index' });
  }
});
