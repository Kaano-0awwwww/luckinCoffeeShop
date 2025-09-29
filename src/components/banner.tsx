import React from 'react'
import { View, Image, Swiper, SwiperItem } from '@tarojs/components'
import './styles/banner.scss'

const Banner: React.FC<any> = ({
  bannerList,
}) => {
  return (
    <View className='swiperContainer'>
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
  )
}

export default Banner