import { View, Image, Text } from '@tarojs/components'
import './styles/FunctionCard.scss'
import coffeeDaoDian from '../../../static/coffeeDaoDian.png'
import send from '../../../static/sned.png'
import buy from '../../../static/buy.png'
import xuYuan from '../../../static/xuYuan.png'
import gift from '../../../static/gift.png'
import meeting from '../../../static/meeting.png'
import pingDan from '../../../static/pingDan.png'

export default function FunctionCard() {
  // 定义服务选项数据
  const serviceOptions = [
    {
      icon: coffeeDaoDian,
      title: '到店取',
      subtitle: '提前点单免排队'
    },
    {
      icon: send,
      title: '幸运送',
      subtitle: '外卖及时送达'
    },
    {
      icon: buy,
      title: '电商购',
      subtitle: '国咖啡买周边'
    }
  ]

  // 定义促销活动数据
  const promotions = [
    {
      icon: xuYuan,
      title: '星运许愿',
      subtitle: '每日抽好礼'
    },
    {
      icon: gift,
      title: '礼品卡',
      subtitle: '送TA咖啡'
    },
    {
      icon: meeting,
      title: '多人团餐',
      subtitle: '一键开票'
    },
    {
      icon: pingDan,
      title: '拼单满减',
      subtitle: '一起点更划算'
    }
  ]

  return (
    <View className='functionCard'>
      {/* 服务选项区域 */}
      <View className='serviceOptions'>
        {serviceOptions.map((option, index) => (
          <View key={index} className='serviceOption'>
            <Image 
              src={option.icon} 
              className='serviceIcon' 
              mode='aspectFill'
            />
            <View className='titleBox'>
              <Text className='serviceTitle'>{option.title}</Text>
              <Text className='serviceSubtitle'>{option.subtitle}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* 促销活动区域 */}
      <View className='promotions'>
        {promotions.map((promo, index) => (
          <View key={index} className='promotion'>
            <Image 
              src={promo.icon} 
              className='promotionIcon' 
              mode='aspectFill'
            />
            <View className='titleBox'>
              <Text className='promotionTitle'>{promo.title}</Text>
              <Text className='promotionSubtitle'>{promo.subtitle}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}