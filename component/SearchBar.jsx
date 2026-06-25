import { View, TextInput, Text } from "react-native";
import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <View
      style={{
        marginHorizontal: 10,
        marginTop: 10,
      }}
    >
      <TextInput
        placeholder="Search food..."
        value={search}
        onChangeText={setSearch}
        style={{
          backgroundColor: "#bebbc2",
          padding: 12,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: "white",
        }}
      />

      <View>
        <Text style={{ marginTop: 10 }}>
          You typed: {search}
        </Text>
      </View>
    </View>
  );
}