const { activities } = require('../../utils/data.js');
const store = require('../../utils/store.js');

Page({
  data: {
    act: null,
    name: '',
    contact: '',
    count: 1,
    note: ''
  },

  onLoad(options) {
    const act = activities.find(function (a) { return a.id === options.id; });
    this.setData({ act: act || null });
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail.value });
  },

  onCountChange(e) {
    const delta = Number(e.currentTarget.dataset.delta);
    const next = Math.min(Math.max(this.data.count + delta, 1), 10);
    this.setData({ count: next });
  },

  submit() {
    const { act, name, contact, count, note } = this.data;
    if (!act) return;
    if (!name.trim()) {
      wx.showToast({ title: '请填写姓名/昵称', icon: 'none' });
      return;
    }
    if (!contact.trim()) {
      wx.showToast({ title: '请填写微信号或手机号', icon: 'none' });
      return;
    }
    const joined = act.joined + store.localJoinedCount(act.id);
    if (joined + count > act.capacity) {
      wx.showToast({ title: '名额不够啦，减少人数试试', icon: 'none' });
      return;
    }
    store.addSignup({
      id: 's' + Date.now(),
      activityId: act.id,
      activityTitle: act.title,
      dateText: act.dateText,
      timeText: act.timeText,
      name: name.trim(),
      contact: contact.trim(),
      count: count,
      note: note.trim(),
      createdAt: new Date().toLocaleString()
    });
    wx.showModal({
      title: '报名成功 🎉',
      content: '群主会通过你留的联系方式私信你，发集合定位并拉你进群。请留意消息～',
      showCancel: false,
      confirmText: '好的',
      success: function () {
        wx.switchTab({ url: '/pages/my/my' });
      }
    });
  }
});
