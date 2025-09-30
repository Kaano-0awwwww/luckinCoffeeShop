import { View, Image, Text } from "@tarojs/components"
import './styles/imageCard.scss'

interface ImageCardProps {
  url: any;
  title: string;
  subTitle: string;
  highlightTitle?: string;
}
export default function MemberPurchase(props: ImageCardProps) {
    return (
        <View className='member-purchase-container'>
          <Image 
            src={props.url}
            className='member-icon'
            mode='widthFix'
          />
        {/* <Text className='member-title'>{props.title}</Text> */}
          <Image 
            src={props.title}
            mode='widthFix'
            className='member-title'
          />
        <Text className='member-subtitle'>{props.subTitle}<Text className='highlight'>
          {props.highlightTitle}</Text></Text>
        </View>
    )
}