import React from 'react'
import { View } from '@tarojs/components'
import './styles/IconTextRL.scss' // 修改导入路径

const IconTextLR: React.FC<any> = ({
  text = 'text',
  icon = 'chevron-right',
  color = '#111',
  customClassName = '',
  customIconClassName = ''
}) => {

  return (
    <View className={`iconText ${customClassName}`}>
      <View className='item'>
        <View className='itemText' style={{ color }}>{text}</View>
        <View className={`at-icon at-icon-${icon} ${customIconClassName}`} style={{ color }} />
      </View>
    </View>
  )
}

export default IconTextLR