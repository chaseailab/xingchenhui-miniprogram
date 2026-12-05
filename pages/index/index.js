const { categories, activities } = require('../../utils/data.js');
const store = require('../../utils/store.js');

Page({
  data: {
    categories: categories,
    currentCat: '全部',
    list: []
  },

  onLoad() {
    this.refresh('全部');
  },

  onShow() {
    this.refresh(this.data.currentCat);
  },

  refresh(cat) {
    const list = activities
      .filter(function (a) { return cat === '全部' || a.category === cat; })
      .map(function (a) {
        const joined = a.joined + store.localJoinedCount(a.id);
        return Object.assign({}, a, {
          joined: joined,
          left: Math.max(a.capacity - joined, 0),
          full: joined >= a.capacity
        });
      });
    this.setData({ list: list, currentCat: cat });
  },

  onPickCat(e) {
    this.refresh(e.currentTarget.dataset.cat);
  },

  goDetail(e) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id });
  }
});
