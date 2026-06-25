
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
} from "react-native";
import { useSelector } from "react-redux";
const restaurants = [
  {
    id: "1",
    name: "Burger King",
    rating: 4.5,
    time: "25 min",
    category: "Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
  },

  {
    id: "2",
    name: "Pizza Hut",
    rating: 4.4,
    time: "30 min",
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
  },

  {
    id: "3",
    name: "Cafe Coffee Day",
    rating: 4.3,
    time: "15 min",
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
  },
];



export default function RestaurantList() {
  const selcted=useSelector(
    (state)=>state.category.selectedCategory
  )
 

  const filtered=restaurants.filter((data )=>{
 if(selcted){
  return selcted==data.category
 }
 else{
  return restaurants
 }
  })


    return (
  <View style={{ marginTop: 20 }}>
    <Text
      style={{
        fontSize: 20,
        fontWeight: "bold",
        marginHorizontal: 20,
        marginBottom: 10,
      }}
    >
      Popular Restaurants
    </Text>

    <FlatList
      data={filtered}
      keyExtractor={(item) => item.id}
        scrollEnabled={false}
      renderItem={({ item }) => (
        <Pressable
          style={{
            backgroundColor: "#fff",
            marginHorizontal: 20,
            marginBottom: 15,
            borderRadius: 12,
            overflow: "hidden",
            elevation: 3,
          }}
        >
          <Image
            source={{ uri:item.image }}
            style={{
              width: "100%",
              height: 180,
            }}
          />

          <View style={{ padding: 15 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
              }}
            >
              {item.name}
            </Text>

            <Text
              style={{
                marginTop: 5,
                color: "gray",
              }}
            >
               {item.rating} {item.time}
            </Text>
          </View>
        </Pressable>
      )}
    />
  </View>
);}

