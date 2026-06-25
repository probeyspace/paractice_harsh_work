import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>

      <Image
        source={{
          uri: ""
        }}
        style={styles.profileImage}
      />

      <Text style={styles.name}>Harsh Pandey</Text>
      <Text style={styles.username}>@harshdev</Text>

      <Text style={styles.bio}>
       React Native Learner 
      </Text>

      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.number}>120</Text>
          <Text>Posts</Text>
        </View>

        <View style={styles.stat}>

          <Text style={styles.number}>2.5K
            
          </Text>
          <Text>Followers</Text>
        </View>

       
      </View>

      <View style={styles.button}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 40,
    backgroundColor: "#3a3434",
  },

  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#0099ff",
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 15,
  },

  username: {
    color: "gray",
    marginTop: 4,
  },

  bio: {
    textAlign: "center",
    marginTop: 12,
    paddingHorizontal: 30,
    fontSize: 15,
  },

  statsContainer: {
    flexDirection: "row",
    marginTop: 25,
    width: "90%",
    justifyContent: "space-around",
  },

  stat: {
    alignItems: "center",
  },

  number: {
    fontSize: 20,
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#0099ff",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 30,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});