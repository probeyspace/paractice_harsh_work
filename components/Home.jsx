import { View, Text, Pressable, Button } from "react-native";

const Home = ({ navigation }) => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Hello</Text>
      <Pressable
        style={{
          backgroundColor: "blue",
          padding: 10,
          borderRadius: 8,
          marginVertical: 10,
        }}
      >
        <Text style={{ color: "white" }}>Follow</Text>
      </Pressable>

      <Button
        title="Go to Profile"
        onPress={() => navigation.navigate("Profile")}
      />
    </View>
  );
};

export default Home;