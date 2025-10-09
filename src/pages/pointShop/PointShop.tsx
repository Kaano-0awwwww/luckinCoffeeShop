import { View, Text, Image, ScrollView } from '@tarojs/components'
import React, { useEffect, useState } from 'react'
import OrderTabs from '@/components/OrderTabs'
import iconArrow from '@/static/luckin_icon/point/15-36-46.png'
import iconSparkle from '@/static/luckin_icon/vip/22-43-04.png'
import iconUnderline from '@/static/luckin_icon/vip/22-43-01.png'
import VipTag from '@/components/VipTag'
import iconPoint from '@/static/luckin_icon/point/15-36-19.png'
import iconPoint2 from '@/static/luckin_icon/point/15-36-51.png'
import iconPointDetail from '@/static/luckin_icon/point/15-36-57.png'
import iconPointRule from '@/static/luckin_icon/point/15-35-56.png'
import TabBar from '../../components/TabBar'
import Banner from '../../components/banner'
import './pointShop.scss'
import ProductCard from '../index/components/ProductCard'
import imgProduct from '../../static/product2.jpg'

function PointShop(): React.ReactNode {
  const [currentPage, setCurrentPage] = useState('pages/pointShop/PointShop')
  
  const bannerList = [
    {
      url: 'https://fbbc.cdn.bcebos.com/20251009/ffef7d9f65874f2383d3fa3422cb33bf.jpg'
    },
    {
      url: 'https://fbbc.cdn.bcebos.com/20251009/5e7ef3a20a6045348f5ed1bb2a660bab.jpg'
    }
  ]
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

  const [activeTitle, setActiceTitle] = useState('积分热销');
  const projectTitleList = ['全部商品', ' V1专享', 'V2专享', 'V3专享', 'V4专享',  '健康季大使']
  const recommendTItleList = ['积分+钱购']
  function handleTitle(title: string) {
    setActiceTitle(title)
  }
  return (<>
    <Banner bannerList={bannerList} className='bannerContainer' />
      <View className='container'> 
        <View className='loginCard'>
          <View className='login-card-content'>
            <View className='pointTitle'>
              <Text>我的积分</Text>
              <Image 
                src={iconPoint}
                className='point-img'
                mode='aspectFill'
              />
          </View>
          
          <View className='pointCardContainer'>
            <View className='cardItem'>
              <Text>可用积分</Text>
              <Text style={{ 'color': '#0122a9', 'fontSize': '16Px'}}>0</Text>
            </View>

            <View className='cardItem'>
              <Text>赚积分</Text>
              <View className='iconBox'>
                <Image 
                  src={iconArrow}
                  className='iconArrow'
                  mode='widthFix'
                />
                <Image 
                  src={iconPoint2}
                  className='iconPoint'
                  mode='widthFix'
                />
              </View>
            </View>

            <View className='pointContent'>
              <View className='line'>
                <Image 
                  src={iconPointDetail}
                  className='iconPointDetail'
                  mode='widthFix'
                />
                <Text>积分明细</Text>
              </View>

              <View className='line'>
                <Image 
                  src={iconPointRule}
                  className='iconPointDetail'
                  mode='widthFix'
                />
                <Text>积分规则</Text>
              </View>
            </View>

          </View>

        </View>
        <VipTag className='vipContainer' />
      </View>
      {/* 为你推荐 标题 */}
      <ScrollView scrollX className='projectTitleList'>
        {
          recommendTItleList.map((title, index) => (
          <View className='recommend-title' key={index}>
            <Text className='recommend-text'>{title}</Text>
            <Image src={iconSparkle} className='sparkle-icon' mode='widthFix' />
            <Image src={iconUnderline} className='underline' mode='widthFix' />
          </View>
          ))
        }
      </ScrollView>


      <ScrollView scrollX className='projectTitleList'>
        {
          projectTitleList.map((title, index) => (
            <View className={activeTitle === title ? 'hot-project-title active' : 'hot-project-title'} onClick={() => handleTitle(title)} key={index}>
              <Text>{title}</Text>
            </View>
          ))
        }
      </ScrollView>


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
export default PointShop