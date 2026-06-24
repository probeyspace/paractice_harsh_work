import { View, Text, Image } from "react-native";

export default function Banner() {
  return (
    <View
      style={{
        backgroundColor: "#ff7043",
        marginHorizontal: 10,
        marginTop: 20,
        borderRadius: 15,
        padding: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View>
        <Text style={{
            color: "white",
            fontSize: 24,
            fontWeight: "bold",
          }}
        > 50% OFF
        </Text>

        <Text
          style={{
            color: "white",
            marginTop: 5,
            fontSize: 16,
          }}
        >
          On Your First Order
        </Text>
      </View>

      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300",
        }}
        style={{
          width: 80,
          height: 80,
          borderRadius: 10,
        }}
      />
    </View>
  );
}