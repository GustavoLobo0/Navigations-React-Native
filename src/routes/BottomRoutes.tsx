import { createBottomTabNavigator, BottomTabScreenProps } from "@react-navigation/bottom-tabs"

import {MaterialIcons } from "@expo/vector-icons"

import { Product } from "@/app/Product"
import { Home } from "@/app/Home"

export type BottomRouteslist = {
  home: undefined
  product: undefined | { id: string }
}

export type BottomRoutesProps<T extends keyof BottomRouteslist> = BottomTabScreenProps<BottomRouteslist, T>

const Tab = createBottomTabNavigator<BottomRouteslist>()

export function BottomRoutes() {
  return (
    <Tab.Navigator initialRouteName="home" screenOptions={{ headerShown: false, tabBarLabelPosition: "beside-icon" }}>
      <Tab.Screen
        name="home"
        component={Home}
        options={{
          tabBarLabel: "Produto",
          tabBarIcon: () => <MaterialIcons name="home" size={24} />
        }} 
      />
      <Tab.Screen
        name="product"
        component={Product}
        options={{ tabBarLabel: "inicio",
          tabBarIcon: () => <MaterialIcons name="add-circle" size={24} />
        }} />


    </Tab.Navigator>
  )
} 