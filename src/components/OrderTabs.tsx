import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import iconDefaultOrder from '../static/default_order.png';
import iconList from '../static/list.png';
import './styles/orderTabs.scss'

interface TabsProps {
  tabType: 'default' | 'sales' | 'price' | 'new';
  onTabChange: (type: 'default' | 'sales' | 'price' | 'new') => void;
}

interface TabItem {
  type: string;
  text: string;
  icon: string;
  activeIcon?: string;
  active: boolean;
  onClick: () => void
}

export default function Tabs({ tabType, onTabChange }: TabsProps): React.ReactNode {
  return (
    <View className='tabs'>
      <View className='tab-content'>
        <View 
          className={`tab-item ${tabType === 'default' ? 'active' : ''}`} 
          onClick={() => onTabChange('default')}
        >
          默认
        </View>
        <View 
          className={`tab-item ${tabType === 'sales' ? 'active' : ''}`} 
          onClick={() => onTabChange('sales')}
        >
          <Text>销量</Text>
          <Image src={iconDefaultOrder} className='order-img' mode='widthFix' />
        </View>
        <View 
          className={`tab-item ${tabType === 'price' ? 'active' : ''}`} 
          onClick={() => onTabChange('price')}
        >
          <Text>价格</Text>
          <Image src={iconDefaultOrder} className='order-img' mode='widthFix' />
        </View>
        <View 
          className={`tab-item ${tabType === 'new' ? 'active' : ''}`} 
          onClick={() => onTabChange('new')}
        >
          <Text>新品</Text>
          <Image src={iconDefaultOrder} className='order-img' mode='widthFix' />
        </View>
      </View>
      <Image src={iconList} mode='widthFix' className='tab-img' />
    </View>
  );
}