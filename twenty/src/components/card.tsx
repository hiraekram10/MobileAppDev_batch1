import { View, Text,Image, StyleSheet } from 'react-native'
import React from 'react'

type Props = {
    name:string
    price:number
    imageUrl:string
}


 function Card({name,price,imageUrl}:Props) {
  return (
    <View style={design.container}>
        <Image style={design.img} source={{uri:imageUrl}} />
      <Text className='bg-blue-300' style={design.txt}>{name}</Text>
      <Text className='text-green-400' style={design.txt}>{price}$</Text>
      <Text>⭐⭐⭐</Text>
    </View>
  )
}


const design = StyleSheet.create({
    container:{
        width:300,
        height:300,
        borderColor:'gray',
        borderWidth:1,
        borderStyle:'solid',
        marginHorizontal:'auto',
        marginVertical:2,
        borderRadius:10

    },
    img:{
        width:'100%',
        height:'70%',
        borderTopLeftRadius:10,
        borderTopRightRadius:10
        
    },
    txt:{
        fontSize:20,
        fontWeight:700,
        paddingTop:5,
        textAlign:'center',
        
    }
})

export default Card