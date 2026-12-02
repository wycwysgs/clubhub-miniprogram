const store = require('./utils/store.js')

App({
  onLaunch() {
    // 首次启动时写入演示数据
    store.init()

    // 记录状态栏高度，页面自定义头部时使用
    let statusBarHeight = 20
    try {
      if (wx.getWindowInfo) {
        statusBarHeight = wx.getWindowInfo().statusBarHeight || 20
      } else {
        statusBarHeight = wx.getSystemInfoSync().statusBarHeight || 20
      }
    } catch (e) {
      statusBarHeight = 20
    }
    this.globalData.statusBarHeight = statusBarHeight
  },

  /**
   * 全局脚本错误：直接把错误弹出来，避免"点了没反应"却不知道原因。
   * 调试阶段很有用，正式发布时可以改成 console.error。
   */
  onError(err) {
    console.error('[GlobalError]', err)
    wx.showModal({
      title: '运行出错',
      content: String(err).slice(0, 300),
      showCancel: false,
      confirmText: '知道了'
    })
  },

  /**
   * 跳转到不存在的页面时触发（例如页面没被打进包里）。
   * 明确提示是哪个页面找不到，便于排查。
   */
  onPageNotFound(res) {
    console.error('[PageNotFound]', res)
    wx.showModal({
      title: '页面不存在',
      content: '找不到页面：' + (res.path || '未知') + '\n请点击「编译」重新构建',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  globalData: {
    statusBarHeight: 20,
    appName: '社团汇'
  }
})
