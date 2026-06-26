import { View, Text, StyleSheet, Pressable } from "react-native";

export default function OrderDetails({ route, navigation }) {
  const { category } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Summary</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Selected Category</Text>
        <Text style={styles.value}>{category}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Total Amount</Text>
        <Text style={styles.price}>₹200</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 25,
  },

  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  label: {
    fontSize: 16,
    color: "#777",
    marginBottom: 6,
  },

  value: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ff7043",
  },

  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 20,
  },

  price: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  button: {
    marginTop: 30,
    backgroundColor: "#ff7043",
    width: "100%",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});