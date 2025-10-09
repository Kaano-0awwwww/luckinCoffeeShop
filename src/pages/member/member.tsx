import { View, Text, Image } from '@tarojs/components'
import React, { useEffect, useState } from 'react'
import OrderTabs from '@/components/OrderTabs'
import iconCoffee from '@/static/luckin_icon/vip/22-43-09.png'
import iconCoffee2 from '@/static/luckin_icon/vip/22-43-12.png'
import iconCoffee3 from '@/static/luckin_icon/vip/22-43-14.png'
import iconCoffeeBean from '@/static/luckin_icon/vip/22-43-18.png'
import iconClassify from '@/static/luckin_icon/vip/22-42-50.png'
import iconSparkle from '@/static/luckin_icon/vip/22-43-04.png'
import iconUnderline from '@/static/luckin_icon/vip/22-43-01.png'
import TabBar from '../../components/TabBar'
import NavBar from './components/NavBar'
import Banner from '../../components/banner'
import './member.scss'
import ProductCard from '../index/components/ProductCard'
import imgProduct from '../../static/product2.jpg'


function VipShop(): React.ReactNode {
  const [currentPage, setCurrentPage] = useState('pages/member/Member')
  
  const bannerList = [
    {
      url: 'https://fbbc.cdn.bcebos.com/20251009/ffef7d9f65874f2383d3fa3422cb33bf.jpg'
    },
    {
      url: 'https://fbbc.cdn.bcebos.com/20251009/5e7ef3a20a6045348f5ed1bb2a660bab.jpg'
    }
  ]
  const categories = [
    { name: '冻干咖啡', url: iconCoffee},
    { name: '挂耳咖啡', url: iconCoffee2 },
    { name: '咖啡液', url: iconCoffee3 },
    { name: '咖啡豆', url: iconCoffeeBean },
    { name: '全部分类', url: iconClassify }
  ];
    const productList = [
    {
      image: imgProduct,
      title: '瑞幸即溶咖啡2.3g加量装太空杯 FD航天冻干科技 锁住咖...',
      subtitle: '0糖 | 加浓美式 | 加浓拿铁',
      promotions: [
        { type: 'buy1get1', text: '买2赠1 (6选1)' },
        { type: 'buy1get1', text: '买3赠1 (3选1)' }
      ],
      tags: ['限购5份'],
      originalPrice: 99,
      discountedPrice: 69,
      sales: '508300',
      limit: 6
    },
    {
      image: imgProduct,
      title: '瑞幸醇香浓缩咖啡液 32杯/盒',
      subtitle: '0糖0脂 | 热量约6.9kcal/杯',
      promotions: [
        { type: 'buy2get1', text: '买2盒赠1件赠品' }
      ],
      tags: ['限购5份'],
      originalPrice: 99,
      discountedPrice: 76,
      sales: '431500',
      limit: 4
    },
    {
      image: imgProduct,
      title: '瑞幸自然风物系列即溶咖啡 3g大杯量装（18杯/盒）',
      subtitle: '3g/杯大杯量 | 04-06 3种风味混合装',
      promotions: [
        { type: 'buy1get1', text: '买1赠1 (2选1)' },
        { type: 'buy2get1', text: '买2赠1 (4选1)' }
      ],
      tags: ['限购5份'],
      originalPrice: 119,
      discountedPrice: 104,
      sales: '250000',
      limit: 5
    },
    {
      image: imgProduct,
      title: '瑞幸轻享系列 玉米须黑咖啡/肉桂黑咖啡/绿原酸黑咖啡 ...',
      subtitle: '玉米须黑咖啡24杯 | 肉桂黑咖啡12杯',
      promotions: [
        { type: 'buy2get1', text: '下单2盒套餐 送赠(4选1)' }
      ],
      tags: ['限购5份'],
      originalPrice: 149.7,
      discountedPrice: 96,
      sales: '180000',
      limit: 3
    }
  ];
  // tabs排序类型
  const [tabType, setTabType] = useState<'default' | 'sales' | 'price' | 'new'>('default'); 
  function handleTab(type: 'default' | 'sales' | 'price' | 'new') {
    setTabType(type)
  }

  return (<>
    <NavBar />

    <View className='container'>
      <Banner bannerList={bannerList} className='bannerContainer' />

      <View className='hot-categories'>
        <Text className='category-title'>热门分类</Text>
        <View className='category-list'>
          {categories.map((item, index) => (
            <View key={index} className='category-item'>
              <Image src={item.url} className='category-icon' />
              <Text className='category-text'>{item.name}</Text>
            </View>
          ))}
        </View>
      </View>
      
      {/* 为你推荐 标题 */}
      <View className='recommend-title'>
          <Text className='recommend-text'>为你推荐</Text>
          <Image src={iconSparkle} className='sparkle-icon' mode='widthFix' />
          <Image src={iconUnderline} className='underline' mode='widthFix' />
      </View>
      
      <View className='hot-project-title'>
        <Text>热销产品</Text>
      </View>

      <OrderTabs tabType={tabType} onTabChange={handleTab} />
      {/* 商品列表 */}
      <View className='product-list'> 
        {
          productList.map((item, index) => (
            <ProductCard key={index} {...item} />
          ))
        }
      </View>
    </View>
    
    <TabBar 
      currentPage={currentPage}
      color='#B7B7B7'
      checkedColor='#3C8DFF'
      backgroundColor='#FFFFFF'
      zIndex={1000}
    />

  </>)
}
export default VipShop