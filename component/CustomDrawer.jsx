import {
  DrawerContentScrollView,
} from "@react-navigation/drawer";

import { View,Text,Image, Pressable, StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function CustomDrawer(props) {

  const { navigation } = props;

  return (
    <DrawerContentScrollView>

      <View style={styles.header}>

        <Image
          source={{
            uri: "",
          }}
          style={styles.image}
        />

        <Text style={styles.name}>
          Harsh Pandey
        </Text>

        <Text style={styles.email}>
          harsh@gmail.com
        </Text>

      </View>

      <Pressable
        style={styles.item}
        onPress={() => navigation.navigate("Home")}
      >
        <Ionicons
          name="home-outline"
          size={24}
        />

        <Text style={styles.text}>
          Home
        </Text>
      </Pressable>

      <Pressable
        style={styles.item}
        onPress={() => navigation.navigate("Profile")}
      >
        <Ionicons
          name="person-outline"
          size={24}
        />

        <Text style={styles.text}>
          Profile
        </Text>
      </Pressable>

      <Pressable
        style={styles.item}
        onPress={() => navigation.navigate("Orders")}
      >
        <Ionicons
          name="bag-outline"
          size={24}
        />

        <Text style={styles.text}>
          Orders
        </Text>
      </Pressable>

      <Pressable
        style={styles.item}
        onPress={() => navigation.navigate("Settings")}
      >
        <Ionicons
          name="settings-outline"
          size={24}
        />

        <Text style={styles.text}>
          Settings
        </Text>
      </Pressable>

      <View style={styles.footer}>

        <Pressable
          style={styles.item}
          onPress={() => alert("Logout")}
        >
          <Ionicons
            name="log-out-outline"
            size={24}
            color="red"
          />

          <Text
            style={[
              styles.text,
              { color: "red" },
            ]}
          >
            Logout
          </Text>

        </Pressable>

      </View>

    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({

  header: {
    alignItems: "center",
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
    borderWidth: 2,
    borderColor:"blue",
    
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
  },

  email: {
    color: "gray",
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
  },

  text: {
    fontSize: 17,
    marginLeft: 15,
  },

  footer: {
    marginTop: 30,
    borderTopWidth: 1,
    borderColor: "#ddd",
    paddingTop: 15,
  },

});