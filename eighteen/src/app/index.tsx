import { Text, View, StyleSheet,Button } from "react-native";
import Themebtn from "@/components/themebtn";
export default function Index() {
  return (
    <View style={style.container}>
   Home
  <Themebtn val={}/>
    </View>
  );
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

