import React from 'react'
import { View, Image } from '@tarojs/components'
import './styles/card.scss' // 修改导入路径
import IconTextRL from './IconTextRL'

interface CardV3Props {
  title?: string
  subTitle?: string
  children: React.ReactNode
  className?: string
  active?: boolean
  theme?: 'default' | 'live' | 'member' | 'whiteblue'
  hasMore?: boolean
  onClickMore?: () => void
  backgroundColor?: string
  moreText?: string
}

const Card: React.FC<CardV3Props> = ({
  title= '',
  subTitle= '',
  children,
  className,
  active,
  theme,
  hasMore = false,
  moreText = '更多 >',
  onClickMore = () => { }
}) => {
  return (
    <View
      className={`
        cardV3
        ${className}
        ${active ? 'active' : ''}
        ${theme ? theme : ''}
      `}
    >
      <View className='cardContent'>
        <View
          className='title'
          onClick={onClickMore}
        >
          <View className='titleText'>
            {title}
          </View>
          <View className='subTitleText'>
            {subTitle}
          </View>
          <View
            className='more'
            onClick={onClickMore}
            style={{
              display: hasMore ? 'block' : 'none'
            }}
          >
            <IconTextRL
              text={moreText}
              icon='chevron-right'
              customIconClassName='moreIcon'
            />
          </View>
        </View>
        {children}
      </View>
    </View>
  )
}

export default Card