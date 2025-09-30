import { View, Image, Text } from "@tarojs/components"
import { hideTabBar, switchTab } from "@tarojs/taro"
import { useCallback, useEffect } from "react"
import './styles/tabBar.scss'
import iconHome from '../static/home.png'
import iconHomeSelect from '../static/home@selected.png'
import shop from '../static/cart.png'
import shopSelect from '../static/cart@selected.png'
import iconMy from '../static/my.png'
import iconMySelect from '../static/my@selected.png'
import vipShop from '../static/vipShop.png'
import vipShopSelect from '../static/vipShop@selected.png'
import iconLuckin from '../static/luckin.png'

interface Props {
    currentPage: string; // 当前页面
    color?: string | '#B7B7B7'; // 文字未选择颜色
    checkedColor?: string | '#3C8DFF'; // 文字选择颜色
    backgroundColor?: string | '#FFFFF'; // tabBar背景颜色
    zIndex?: number | 1000; // 元素层级
}

interface TabBarItem {
    pagePath: string
    text: string
    iconPath: string
    selectedIconPath: string
}

export default ({ currentPage, color = '#B7B7B7', checkedColor = '#3C8DFF', backgroundColor = '#FFFFF', zIndex = 1000 }: Props) => {
    const wordColor = color;
    const selectColor = checkedColor;
    const height = 63; // tabBar栏高度
    
    const tabbarList: TabBarItem[] = [
        {
            pagePath: 'pages/index/Index',
            iconPath: iconHome,
            selectedIconPath: iconLuckin,
            text: '首页'
        },
        {
            pagePath: 'pages/member/Member',
            iconPath: vipShop,
            selectedIconPath: vipShopSelect,
            text: '会员商城'
        },
        {
            pagePath: 'pages/pointShop/PointShop',
            iconPath: shop,
            selectedIconPath: shopSelect,
            text: '积分商城'
        },
        {
            pagePath: 'pages/ucenter/Ucenter',
            iconPath: iconMy,
            selectedIconPath: iconMySelect,
            text: '我的'
        }
    ];

    // useEffect(() => {
    //   hideTabBar(); // 隐藏tabBar栏
  // }, []);

  function onNav(url: string) {
    console.log(url);
    // process.env.TARO_ENV === 'weapp' ? wx.switchTab({ url }) : switchTab({ url });
    switchTab({ url: `/${url}` })
    }

  const isHomePage = currentPage === 'pages/index/Index';
  
    return (
        <View style={{ height }}>
            <View className='tabbar_main' style={{ zIndex, backgroundColor, height }}>
                {tabbarList.map((item, index) => {
                    return (
                        <View key={index} className='tabbar_item' onClick={() => onNav(item.pagePath)}>
                            {
                                currentPage === item.pagePath ?
                                    <>
                              <Image src={item.selectedIconPath} style={{
                                width: isHomePage ? '50Px' : '20Px',
                                height: isHomePage ? '50Px' : '20Px'
                              }}
                              />
                                        {!isHomePage && (<Text style={{ color: selectColor }}>{item.text}</Text>)}
                                    </> :
                                    <>
                                        <Image src={item.iconPath} />
                                        <Text style={{ color: wordColor }}>{item.text}</Text>
                                    </>
                            }
                        </View>
                    )
                })}
            </View>
        </View>
    )
}