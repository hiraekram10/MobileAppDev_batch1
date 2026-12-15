import { Text, View, StyleSheet, Pressable, TouchableOpacity } from "react-native";
import Themebtn from "@/components/themebtn";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    
    <Themebtn  text={'signup'}  />
     <Themebtn text={'login'}/>
      <Themebtn text={'add to cart'}/>
       <Themebtn text={'next'}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
 
});
