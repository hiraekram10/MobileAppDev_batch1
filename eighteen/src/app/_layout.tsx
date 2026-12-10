import { Stack } from "expo-router";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";

export default function RootLayout() {
  // _____________________components 
  // In React Native, a component is a reusable, independent building block of code that renders part of a mobile app's user interface (UI).
  return <Stack >
    <StackScreen name="index"/>
       <StackScreen name="detail"/>
    
    </Stack>;
}
