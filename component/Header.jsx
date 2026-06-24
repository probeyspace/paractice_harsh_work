import { View, Text, Pressable } from "react-native";

export default function Header() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 15,
        marginTop: 6,
        backgroundColor:"#3c295d"
    
      }}
    >

      <View>
        <Text
          style={{
            color: "#bba6df",
            fontSize: 12,
          }}
        >
          Deliver To
        </Text>

        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Delhi, India
        </Text>
      </View>

    
    </View>
  );
}