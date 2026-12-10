import { View, Text ,TouchableOpacity, StyleSheet} from 'react-native'


export default function Themebtn() {
  return (
    <View>
     <TouchableOpacity style={style.btn}>
        <Text>login</Text>
      </TouchableOpacity>
    </View>
  )
}



const style = StyleSheet.create({
    btn:{
    backgroundColor:"orange",
    padding:5,
    width:50,
    borderRadius:10

  }
})