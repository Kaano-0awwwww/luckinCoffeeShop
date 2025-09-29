export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/cart/cart',
    'pages/member/member', // 新增会员卡页面
    'pages/ucenter/ucenter'
  ],
  window: {
    backgroundTextStyle: 'light',
    // navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black',
    navigationStyle: 'custom',
    backgroundColor: '#f5f5f5'
  },
  tabBar: {
    custom: true,
    list: [
      {
        pagePath: 'pages/index/index',
        text: ''
      },
      {
        pagePath: 'pages/cart/cart',
        text: ''
      },
      {
        pagePath: 'pages/member/member', // 会员卡应指向独立页面
        text: ''
      },
      {
        pagePath: 'pages/ucenter/ucenter',
        text: ''
      }
    ]
  }
});