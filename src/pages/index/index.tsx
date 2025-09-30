import { View, Text, Image, ScrollView, Swiper, SwiperItem  } from '@tarojs/components'
import React, { useEffect, useState } from 'react';
import { getSystemInfoSync } from '@tarojs/taro';
import bannerUrl1 from '@/static/luckin_icon/index/15-33-11.png'
import bannerUrl2 from '@/static/luckin_icon/index/15-33-15.png'
import iconBuy from '@/static/luckin_icon/index/15-33-50.jpg'
import titleUrlBuy from '@/static/luckin_icon/index/15-33-46.png'
import iconGift from '@/static/luckin_icon/index/15-33-53.png'
import titleUrl2 from '@/static/luckin_icon/index/15-33-56.png'
import banner3 from '@/static/luckin_icon/index/15-33-32.jpg'
import banner4 from '@/static/luckin_icon/index/15-33-35.jpg'
import iconSignIn from '@/static/luckin_icon/index/15-33-18.png'
import iconLottery from '@/static/luckin_icon/index/15-33-22.png'
import iconRecord from '@/static/luckin_icon/index/15-34-13.png'
import iconTask from '@/static/luckin_icon/index/15-34-17.png'
import CardSwpier from '../../components/CardSwiper'
import TabBar from '../../components/TabBar'
import product1 from '../../static/product1.jpg'
import titleImg from '../../static/titleImg.jpg'
import './index.scss'
import ProductItem from './components/ProjuctItem'
import Card from '../../components/Card'
import ImageCard from './components/ImageCard'
import VipTag from '../../components/VipTag'

export default function Index() {
  const [currentPage, setCurrentPage] = useState('pages/index/Index');
  const [safeTop, setSafeTop] = useState(0)
  
  useEffect(() => {
    // console.log(getSystemInfoSync().safeArea?.top)
    setSafeTop(getSystemInfoSync().safeArea?.top ?? 0) // 获取顶部安全区域高度
  }, [])

  const bannerList = [
    {
      url: bannerUrl1
    },
    {
      url: bannerUrl2
    }
  ]
  const productList = [
    {
      imageUrl: product1,
      title: '小桑葚果蔬茶（超...）',
      price: 9.9,
      originalPrice: 32,
      isPopular: true
    },
    {
      imageUrl: product1,
      title: '小桑葚果蔬茶（超...）',
      price: 9.9,
      originalPrice: 32,
      isPopular: true
    },
    {
      imageUrl: product1,
      title: '小桑葚果蔬茶（超...）',
      price: 9.9,
      originalPrice: 32,
      isPopular: true
    }
  ]

  const imageCardList = [
    {
      url: iconBuy,
      title: titleUrlBuy,
      subTitle: '即享',
      highlightTitle: '好咖啡'
    },
    {
      url: iconGift,
      title: titleUrl2,
      subTitle: '积分',
      highlightTitle: '当钱花'
    }
  ]
  
  const functionList = [
    {
      icon: iconSignIn,
      title: '每日签到'
    },
    {
      icon: iconLottery,
      title: '每日抽奖'
    },
    {
      icon: iconRecord,
      title: '领取记录'
    },
    {
      icon: iconTask,
      title: '任务中心'
    },
  ]

  const cardSwiperList = [
    {
      id: 1,
      image: banner3,
    },
    {
      id: 2,
      image: banner4,
    }
  ]

  return (<>
      <View className='white' style={{paddingTop: `${safeTop}Px` }}>
        <Swiper
          className='swiper' 
          indicatorColor='#fff'
          indicatorActiveColor='#9da5af'
          circular
          autoplay
          interval={6000}
          duration={800}
        >
          {bannerList.map((item, index) =>
            <SwiperItem
              key={index}
              className='swiperItem' 
            >
              <Image
                src={item.url}
                mode='widthFix'
                style={{ width: '100%' }}
                fadeIn
              />
            </SwiperItem>
          )}
        </Swiper>
      </View>

      <View className='container'>

        {/* 登陆卡片 */}
        {/* <View className='loginContianer'>
          <Card title='' subTitle=''>
              <View className='login-card-content'>
              <Image 
                src='https://fbbc.cdn.bcebos.com/20250925/128a167f74994f18a391528623389c41.jpeg' 
                className='avatar-img'
                mode='aspectFill'
              />
              <View className='login-text'>
                <Text className='login_title'>{'登录/注册 >'}</Text>
                <Text className='greeting'>Hi，加入会员享受更多会员权益哟~</Text>
              </View>
            </View>
            <VipTag className='vipContainer' />
          </Card>
      </View> */}
      
        <View className='loginCard'>
              <View className='login-card-content'>
                <Image 
                  src='https://fbbc.cdn.bcebos.com/20250925/128a167f74994f18a391528623389c41.jpeg' 
                  className='avatar-img'
                  mode='aspectFill'
                />
              <View className='login-text'>
                <Text className='login_title'>{'登录/注册 >'}</Text>
                <Text className='greeting'>Hi，加入会员享受更多会员权益哟~</Text>
              </View>
            </View>
            <VipTag className='vipContainer' />
        </View>


        {/* 功能区域 */}
        <View className='imageCardContainer'>
          {imageCardList.map((item, index) => <ImageCard key={index} {...item} />)}
        </View>
        <View className='functionContainer'>
          {
            functionList.map((item, index) => (
          <view className='functionBox' key={index}>
            <Image 
              src={item.icon}
              className='functionIcon'
              mode='aspectFill'
            />
                <Text className='functionTitle'>{item.title}</Text>
          </view>
            ))
          }
        </View>

        <Card title='会员专区' subTitle='' theme='whiteblue'>
          <CardSwpier cardList={cardSwiperList} showIndicator={false} />
        </Card>

        <Image src={titleImg} mode='widthFix' className='titleImg'></Image>

        <Card title='星运跃迁 开瑞无限' subTitle='' theme='whiteblue'>
          <ScrollView scrollX className='scrollView'>
            {productList.map((item, index) => <ProductItem key={index} {...item} />)}
          </ScrollView>
        </Card>
     
        <TabBar 
          currentPage={currentPage}
          color='#B7B7B7'
          checkedColor='#3C8DFF'
          backgroundColor='#FFFFFF'
          zIndex={1000}
        />
      </View>
    
  </>)
}
