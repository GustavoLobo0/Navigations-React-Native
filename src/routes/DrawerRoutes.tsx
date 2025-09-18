import { createDrawerNavigator, DrawerScreenProps } from "@react-navigation/drawer"

import {MaterialIcons } from "@expo/vector-icons"

import { Product } from "@/app/Product"
import { Home } from "@/app/Home"

export type DrawerScreenList = {
  home: undefined
  product: undefined | { id: string }
}

export type DrawerRoutesProps<T extends keyof DrawerScreenList> = DrawerScreenProps<DrawerScreenList, T>

const Drawer = createDrawerNavigator<DrawerScreenList>()

export function DrawerRoutes() {
  return (
    <Drawer.Navigator initialRouteName="home" screenOptions={{ headerShown: false}}>
      <Drawer.Screen
        name="home"
        component={Home}
        options={{
          drawerLabel: "Home",
          drawerIcon: () => <MaterialIcons name="home" size={24} />
        }} 
      />
      <Drawer.Screen
        name="product"
        component={Product}
        options={{ drawerLabel: "Produto",
          drawerIcon: () => <MaterialIcons name="add-circle" size={24} />
        }} />


    </Drawer.Navigator>
  )
} 