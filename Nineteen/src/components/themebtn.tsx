import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

type myType = {
    text:string
}


export default function Themebtn({text}:myType) {
  return (
    <View style= {styles.btn}>
        <TouchableOpacity style={styles.txt}>{text}</TouchableOpacity>
   
    </View>
  )
}


const styles = StyleSheet.create({
     btn:{
    backgroundColor:'green',
    padding:7,
    color:'white',
    width:100
  },

})