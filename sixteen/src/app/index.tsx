import * as Device from 'expo-device';
import { Platform, StyleSheet,Text,View,TextInput} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// JSX expressions must have one parent element.
//functional base component
export default function HomeScreen(){
 return (
  <SafeAreaView>
  <View>
    <Text>hi user</Text>
  </View>
  <View>
    <TextInput placeholder='write your name here'></TextInput>
  </View>
  </SafeAreaView>
 )
}

