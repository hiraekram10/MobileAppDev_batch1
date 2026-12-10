import { View, Text,TouchableOpacity,StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import Themebtn from '@/components/themebtn'

export default function Detail() {
    const router = useRouter()
    const clickcc= ()=>{
router.push('/')
    }
  return (
    <>
    <View>
      <Text>Detail</Text>
      <Themebtn val={}/>

    </View>
  
    </>
  )
}



const style = StyleSheet.create({
  container:{
    width:500,
    height:600,
    backgroundColor:'green'
  },
  btn:{
    backgroundColor:"orange",
    padding:5,
    width:50,
    borderRadius:10

  }
})
