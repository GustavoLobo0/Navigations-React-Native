import { View } from "react-native"
import { useRoute } from "@react-navigation/native"

import { StackRoutesProps } from "@/routes/StackRoutes"
import { BottomRoutesProps } from "@/routes/BottomRoutes"
import { Header } from "../components/Header"
import { ButtonIcon } from "@/components/ButtonIcon"
import { Title } from "@/components/Title"


export function Product({navigation, route}: BottomRoutesProps<"product">) {
  
  return (
    <View style={{ flex: 1, padding: 32 }}>
      <Header>
        <ButtonIcon name="arrow-circle-left" onPress={() => navigation.navigate('home')} />
        <Title>Product {route.params?.id}</Title>
      </Header>
    </View>
    )
}