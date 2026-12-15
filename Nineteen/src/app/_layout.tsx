import { Stack } from "expo-router";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";

export default function RootLayout() {
  return <Stack>
    <StackScreen name='index' options={{title:'home'}}/>
        <StackScreen name='about' options={{title:'myabout'}} />
  </Stack>;
}
