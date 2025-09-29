import React, { useEffect, useState } from 'react';
import { getSystemInfoSync } from '@tarojs/taro';
import { View, Text, Input, Image } from '@tarojs/components';
import './styles/NavBar.scss'
import iconSearch from '../../../static/search.png'

function NavBar() {
  const [safeTop, setSafeTop] = useState(0)

  useEffect(() => {
    // console.log(getSystemInfoSync().safeArea?.top)
    setSafeTop(getSystemInfoSync().safeArea?.top ?? 0) // 获取顶部安全区域高度
  }, [])

  return (
    <View className='navbar' style={{ paddingTop: safeTop }}>
      {/* 左侧标题 */}
      <Text className='navbar-title'>会员商城</Text>

      {/* 中间搜索框 */}
      <View className='navbar-search'>
        <Image src={iconSearch} className='search-icon' mode='widthFix' />
        <Input
          placeholder='搜索商品'
          className='search-input'
          placeholderClass='search-placeholder'
        />
      </View>

    </View>
  );
};

export default NavBar;