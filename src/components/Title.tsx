import { Text, TextProps } from "react-native";

export function Title({children, ...rest}: TextProps) {
  return (
    <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 10 }} {...rest}>
      {children}
    </Text>
  );
}
