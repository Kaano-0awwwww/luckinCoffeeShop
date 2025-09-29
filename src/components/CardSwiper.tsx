// src/components/CardSwpier.tsx
import { View, Image, Text, Swiper, SwiperItem } from "@tarojs/components"
import './styles/cardSwiper.scss'

interface CardItem {
  id: string | number
  image: string
  title?: string
  subtitle?: string
  tag?: string
  tagColor?: string
  backgroundColor?: string
}

interface CardSwpierProps {
  cardList: CardItem[]
  onItemClick?: (item: CardItem, index: number) => void
  showIndicator?: boolean
  autoplay?: boolean
  interval?: number
  cardWidth?: string // 卡片宽度，如 '90%' 或 '600rpx'
  borderRadius?: string // 圆角大小
  showTag?: boolean // 是否显示标签
}

export default function CardSwpier({
  cardList,
  onItemClick,
  showIndicator = true,
  autoplay = true,
  interval = 6000,
  cardWidth = '90%',
  borderRadius = '16rpx',
  showTag = true
}: CardSwpierProps) {
  return (
    <View className='card-swiper-container'>
      <Swiper
        className='card-swiper'
        indicatorDots={showIndicator}
        indicatorColor='#E0E0E0'
        indicatorActiveColor='#3C8DFF'
        circular
        autoplay={autoplay}
        interval={interval}
        duration={800}
        nextMargin='50px'
      >
        {cardList.map((item, index) => (
          <SwiperItem key={item.id} className='card-swiper-item'>
            <View 
              className='card-item'
              style={{
                width: cardWidth,
                borderRadius: borderRadius,
                backgroundColor: item.backgroundColor || '#ffffff'
              }}
              onClick={() => onItemClick?.(item, index)}
            >
              <Image 
                src={item.image} 
                className='card-image'
                mode='widthFix'
                style={{ borderTopLeftRadius: borderRadius, borderTopRightRadius: borderRadius }}
              />
              {/* {showTag && item.tag && (
                <View 
                  className='card-tag'
                  style={{ backgroundColor: item.tagColor || '#FF4D4F' }}
                >
                  {item.tag}
                </View>
              )}
              <View className='card-content'>
                <Text className='card-title'>{item.title}</Text>
                {item.subtitle && (
                  <Text className='card-subtitle'>{item.subtitle}</Text>
                )}
              </View> */}
            </View>
          </SwiperItem>
        ))}
      </Swiper>
    </View>
  )
}