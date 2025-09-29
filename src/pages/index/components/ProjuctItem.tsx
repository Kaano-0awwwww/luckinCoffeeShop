import React from 'react'
import { View, Image, Text } from '@tarojs/components'
import './styles/productItem.scss'

export interface ProductItemProps {
  imageUrl: string;
  title: string;
  price: number;
  originalPrice?: number;
  isPopular?: boolean;
}

export default function ProductItem({ 
  imageUrl, 
  title, 
  price, 
  originalPrice = 0,
  isPopular = false 
}: ProductItemProps) {
  return (
    <View className='productItem'>
      {/* 商品图片 */}
      <View className='imageContainer'>
        <Image 
          src={imageUrl} 
          className='productImage'
          mode='aspectFill'
        />
        
        {/* 热销标签 */}
        {isPopular || false && (
          <View className='popularTag'>
            <Text className='popularText'>热销</Text>
          </View>
        )}
      </View>
      
      {/* 商品信息 */}
      <View className='infoContainer'>
        <view>
          <Text className='title'>{title}</Text>
        
          {/* 价格信息 */}
          <View className='priceContainer'>
            <Text className='currentPrice'>¥{price.toFixed(1)}<text className='priceTag'>一口价</text></Text>
            <Text className='originalPrice'>面价 ¥{originalPrice}</Text>
          </View>
        </view>
        
        {/* 加号按钮 */}
        <View className='addButton'>
          <View className='plusIcon'>
            <Text className='plusText'>+</Text>
          </View>
        </View>
      </View>
    </View>
  )
}