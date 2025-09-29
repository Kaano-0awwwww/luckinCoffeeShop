import { View, Text, Image, ScrollView,  } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import { useState } from 'react'
import CardSwpier from '../../components/CardSwiper'
import TabBar from '../../components/TabBar'
import product1 from '../../static/product1.jpg'
import Banner from '../../components/banner'
import bannerUrl1 from '../../static/banner1.jpg'
import bannerUrl2 from '../../static/banner2.jpg'
import titleImg from '../../static/titleImg.jpg'
import './index.scss'
import ProductItem from './components/ProjuctItem'
import Card from '../../components/Card'
import ImageCard from './components/ImageCard'
import iconBuy from '../../static/category@selected.png'
import iconGift from '../../static/gift.png'
import iconSignIn from '../../static/signIn.png'
import iconLottery from '../../static/lottery.png'
import iconRecord from '../../static/record.png'
import iconTask from '../../static/task.png'
import VipTag from '../../components/VipTag'

export default function Index() {
  const [currentPage, setCurrentPage] = useState('pages/index/Index');
  useLoad(() => {
    console.log('Page loaded.')
  })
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
      title: '会员购',
      subTitle: '即享',
      highlightTitle: '好咖啡'
    },
    {
      url: iconGift,
      title: '兑好礼',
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
      image: bannerUrl1,
    },
    {
      id: 2,
      image: bannerUrl2,
    }
  ]

  return (
    <View className='index'>
      <Banner bannerList={bannerList}></Banner>
      <View className='container'>

        {/* 登陆卡片 */}
        <View className='loginContianer'>
          {/* <View className='white'></View> */}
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
    </View>
  )
}
