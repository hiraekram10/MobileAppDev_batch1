import * as Device from 'expo-device';
import { Platform, StyleSheet,View,Text ,TouchableOpacity} from 'react-native';





export default function HomeScreen() {
  return (
    <View style={design.box}>
      <Text style={design.mytext}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolorem consequuntur nemo adipisci. Omnis, quos nostrum laborum impedit, officiis cumque fuga nobis harum modi illum adipisci nulla quas consequatur beatae est?</Text>
         <Text style={design.mytext}>hello</Text>
            <Text style={design.mytext}>hello</Text>
               <Text >hello</Text>
               <TouchableOpacity style={design.btn}><Text>sign up</Text></TouchableOpacity>
     
    </View>
  );
}

const design = StyleSheet.create({
  box:{
    backgroundColor: '#4b1b00', // background color kliye
    height:500, // height unit without strings
    width:'80%',
    // padding   space bewteen border and text (inner space of the box)
    // margin space between border and other elements (outer space of the box)
   padding:10,
  //  marginTop:20
  marginHorizontal:'auto',
  marginVertical:'auto'
    
  },
  mytext:{
color:'white'
  }
  , btn :{
    backgroundColor:'white',
    borderColor:"black",
    borderWidth:2,
    width:90,
    borderRadius:10,
    padding:2

  }
})









// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     flexDirection: 'row',
//   },
//   safeArea: {
//     flex: 1,
//     paddingHorizontal: Spacing.four,
//     alignItems: 'center',
//     gap: Spacing.three,
//     paddingBottom: BottomTabInset + Spacing.three,
//     maxWidth: MaxContentWidth,
//   },
//   heroSection: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     flex: 1,
//     paddingHorizontal: Spacing.four,
//     gap: Spacing.four,
//   },
//   title: {
//     textAlign: 'center',
//   },
//   code: {
//     textTransform: 'uppercase',
//   },
//   stepContainer: {
//     gap: Spacing.three,
//     alignSelf: 'stretch',
//     paddingHorizontal: Spacing.three,
//     paddingVertical: Spacing.four,
//     borderRadius: Spacing.four,
//   },
// });
