import { View, Text, Pressable, Button } from "react-native";
import Header from "../component/Header";
import {ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "../component/SearchBar";
import Banner from "../component/Banner";
import Categories from "../component/Categories";
import RestaurantList from "../component/RestrauntList";
const Home = ({ navigation }) => {
  return (
  <ScrollView showsVerticalScrollIndicator={false}>
  <SafeAreaView>
    <Header />
  </SafeAreaView>

  <SearchBar />
  <Banner/>
  <Categories/>
  <RestaurantList/>
  <View style={{ marginTop: "auto" }}>
    <Button
      title="Go to Profile"
      onPress={() => navigation.navigate("Profile")}
    />
  </View>
  </ScrollView >
  );
};

export default Home;