import { createNativeStackNavigator, NativeStackScreenProps } from "@react-navigation/native-stack"

import { Product } from "@/app/Product"
import { Home } from "@/app/Home"

export type StackRouteslist = {
  home: undefined
  product: undefined | { id: string }
}

export type StackRoutesProps<T extends keyof StackRouteslist> = NativeStackScreenProps<StackRouteslist, T>

const Stack = createNativeStackNavigator<StackRouteslist>()

export const StackRoutes = () => {
  return (
    <Stack.Navigator initialRouteName="home" screenOptions={{headerShown: false}}>
      <Stack.Screen name="product" component={Product} />
      <Stack.Screen name="home" component={Home} />
    </Stack.Navigator>
  )
}