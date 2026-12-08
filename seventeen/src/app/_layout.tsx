import { Stack } from "expo-router";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";

export default function RootLayout() {
  return <Stack screenOptions={{
    // headerShown:false
    headerStyle:{
      backgroundColor:'yellow'
    }
  }}>
    <StackScreen name="index"/>
    <StackScreen name="about"/>
        <StackScreen name="services"/>
  </Stack>;
}
