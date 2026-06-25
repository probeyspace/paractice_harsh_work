// components/CustomDrawer.js

import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";

import { View, Text, Image, StyleSheet } from "react-native";

export default function CustomDrawer(props) {
  return (
    <DrawerContentScrollView {...props}>

      <View style={styles.header}>
        <Image
          source={{
            uri: "",
          }}
          style={styles.image}
        />

        <Text style={styles.name}>Harsh Pandey</Text>
        <Text style={styles.email}>harsh@gmail.com</Text>
      </View>

      <DrawerItemList {...props} />

    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    padding: 20,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  email: {
    color: "gray",
  },
});