import { View, Text, Image } from '@tarojs/components'
import { useState } from 'react';
import Card from '@/components/Card'
import iconPay from '@/static/luckin_icon/my/15-37-38.png'
import iconDeliver from '@/static/luckin_icon/my/15-37-40.png'
import iconReceived from '@/static/luckin_icon/my/15-37-43.png'
import iconEvaluate from '@/static/luckin_icon/my/15-37-48.png'
import iconAfterSales from '@/static/luckin_icon/my/15-38-07.png'
import iconExchange from '@/static/luckin_icon/my/15-39-12.png'
import iconHistory from '@/static/luckin_icon/my/15-39-15.png'
import iconCollection from '@/static/luckin_icon/my/15-39-21.png'
import iconAddress from '@/static/luckin_icon/my/15-39-00.png'
import iconInvoice from '@/static/luckin_icon/my/15-39-02.png'
import iconService from '@/static/luckin_icon/my/15-38-54.png'
import iconGetHistory from '@/static/luckin_icon/my/15-39-17.png'
import iconTask from '@/static/luckin_icon/my/15-38-57.png'
import iconBill from '@/static/luckin_icon/my/15-39-05.png'
import iconSetting from '@/static/luckin_icon/my/15-39-08.png'
import TabBar from '../../components/TabBar'
import './ucenter.scss'

export default function Ucenter() {
  const [currentPage, setCurrentPage] = useState('pages/ucenter/Ucenter');
  const orderList =[
    { name: '待付款', url: iconPay},
    { name: '待发货', url: iconDeliver },
    { name: '待收货', url: iconReceived },
    { name: '待评价', url: iconEvaluate },
    { name: '退换/售后', url: iconAfterSales }
  ]
  const toolList =[
    { name: '兑换记录', url: iconExchange},
    { name: '我的足迹', url: iconHistory },
    { name: '我的收藏', url: iconCollection },
    { name: '收货地址', url: iconAddress },
    { name: '发票管理', url: iconInvoice },
    { name: '我的客服', url: iconService},
    { name: '领取记录', url: iconGetHistory },
    { name: '任务中心', url: iconTask },
    { name: '领券中心', url: iconBill },
    { name: '设置', url: iconSetting }
  ]

  return (<>
    <View className='avatarContainer'>
      <View className='loginLine'>
        <Image 
          src='https://fbbc.cdn.bcebos.com/20250925/128a167f74994f18a391528623389c41.jpeg' 
          className='avatarImg'
          mode='aspectFill'
        />
        <Text className=''>{'登录/注册 >'}</Text>
      </View>
    </View>

    <View className='container'>
      <View className='vipContainer'>
        <View className='vipTag'>
          <Text>Hi,加入会员享受更多会员权益呦～</Text>
          <Text>{'等级权益 >'}</Text>
        </View>
        <Card title='' subTitle=''>
          <View className='statsBox'>
            <View className='statItem'>
              <Text className='statNum'>0</Text>
              <Text className='statLabel'>会员积分</Text>
            </View>
            <View className='statItem'>
              <Text className='statNum'>0</Text>
              <Text className='statLabel'>卡券包</Text>
            </View>
          </View>
        </Card>
      </View>

      <Card title='我的订单' subTitle='' hasMore moreText='全部订单 >'>
        <View className='order-list'>
          {orderList.map((item, index) => (
            <View key={index} className='order-item'>
              <Image src={item.url} className='order-icon' />
              <Text className='order-text'>{item.name}</Text>
            </View>
          ))}
            </View>
      </Card>

      <Card title='常用工具'>
        <View className='tool-list'>
          {toolList.map((item, index) => (
            <View key={index} className='tool-item'>
              <Image src={item.url} className='tool-icon' />
              <Text className='tool-text'>{item.name}</Text>
            </View>
          ))}
        </View>
      </Card>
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