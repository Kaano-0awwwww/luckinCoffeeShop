import React from "react";
import { View, Image } from "@tarojs/components";
import './styles/vipTag.scss'
import iconVip from '../static/vip.png'

export default function VipTag({
  className = ''
}): React.ReactNode {
  return (<>
    <View className={`vip-tag-container ${className}`}>
      <View className='line'>
        <Image
          src={iconVip}
          className='vip-icon'
          mode='widthFix'
        />
        <View className='vip-text'>{'会员权益 >'}</View>
      </View>
    </View>
  </>)
}