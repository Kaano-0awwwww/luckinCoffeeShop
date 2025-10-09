export default defineAppConfig({
  pages: [
    'pages/index/Index',
    'pages/pointShop/PointShop',
    'pages/member/Member', 
    'pages/ucenter/Ucenter'
  ],
  // subPackages: [        // 分包配置
  //     {
  //       root: "pages",  // 分包根目录
  //       pages: [          // 分包内页面路径（相对root）

  //       ],
  //       independent: true // 可选：声明为独立分包
  //     },
  //   ],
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
        pagePath: 'pages/index/Index',
        text: ''
      },
      {
        pagePath: 'pages/pointShop/PointShop',
        text: ''
      },
      {
        pagePath: 'pages/member/Member', // 会员卡应指向独立页面
        text: ''
      },
      {
        pagePath: 'pages/ucenter/Ucenter',
        text: ''
      }
    ]
  }
});