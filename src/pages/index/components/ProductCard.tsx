import React from 'react';
import { View, Image, Text } from '@tarojs/components';
import './styles/productCard.scss';

const ProductCard: React.FC<any> = (product) => {
  return (
    <View className='product-card'>
      {/* 图片区域 */}
      <View className='image-container'>
        <Image src={product.image} className='product-image' mode='widthFix' />
        {/* 促销标签 */}
        {/* {product.promotions && (
          <View className='promotions'>
            {product.promotions.map((promo, index) => (
              <Text key={index} className={`promotion-tag ${promo.type}`}>
                {promo.text}
              </Text>
            ))}
          </View>
        )} */}
      </View>

      <View className='content-container'>
             {/* 商品标题 */}
        <Text className='product-title'>瑞幸自然风物系列即溶咖啡 3g大杯量装（18杯/盒）</Text>
        {/* <Text className="product-subtitle">{product.subtitle}</Text> */}

        {/* 促销标签行 */}
        <View className='tags-row'>
        {product.tags?.map((tag, index) => (
          <Text key={index} className='tag-item'>{tag}</Text>
        ))}
        </View>

      {/* 价格 */}
        <View className='price-container'>
          {/* <Text className='original-price'>¥99</Text> */}
          <Text className='discounted-price'>预估到手价</Text>
          <Text className='highlight'>¥ 69.00</Text>
        </View>

        {/* 销量 & 限购 */}
        {/* <View className='bottom-info'>
          <Text className='sales'>已售卖{12481}+件</Text>
          <Text className='limit'>限购{6}件</Text>
        </View> */}
      </View>
    </View>
  );
};

export default ProductCard;