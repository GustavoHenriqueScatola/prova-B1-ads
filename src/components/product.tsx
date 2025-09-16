import React from 'react'; 
import { View, Text } from 'react-native'; 

type ProductProps = { 
  name: string; 
}; 

export function Product({ name }: ProductProps) { 
  return ( 
    <View> 
      <Text>{name}</Text> 
    </View> 

  ); 

} 
