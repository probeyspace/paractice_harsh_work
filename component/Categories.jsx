import { View, Text, FlatList, Pressable, Image } from "react-native";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNum, selectCategory } from "../redux/categorySlice";

import { useNavigation } from "@react-navigation/native";
import { Button } from "react-native-web";


export default function Categories() {
    // const [selectedCategory, setSelectedCategory] = useState("");
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const selectedCategory = useSelector(
        (state) => state.category.selectedCategory
    );
    const numbe = useSelector(
        (state) => state.category.number
    )

    const categories = [
        {
            id: "1",
            name: "Pizza",
            image:
                "https://cdn-icons-png.flaticon.com/512/3132/3132693.png",
        },
        {
            id: "2",
            name: "Burger",
            image:
                "https://cdn-icons-png.flaticon.com/512/5787/5787016.png",
        },
        {
            id: "3",
            name: "Coffee",
            image:
                "https://cdn-icons-png.flaticon.com/512/2935/2935307.png",
        },
        {
            id: "4",
            name: "Noodles",
            image:
                "https://cdn-icons-png.flaticon.com/512/2515/2515183.png",
        },
        {
            id: "5",
            name: "Cake",
            image:
                "https://cdn-icons-png.flaticon.com/512/2682/2682446.png",
        },
    ];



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
                Categories
            </Text>

            <FlatList
                data={categories}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() => dispatch(selectCategory(item.name))}
                        style={{
                            backgroundColor:
                                selectedCategory === item.name ? "#ff7043" : "#f2f2f2",
                            padding: 15,
                            borderRadius: 12,
                            marginLeft: 20,
                            alignItems: "center",

                        }}
                    >
                        <Image
                            source={{ uri: item.image }}
                            style={{
                                width: 50,
                                height: 50,
                            }}
                        />

                        <Text
                            style={{
                                marginTop: 5,
                                fontWeight: "600",
                                color:
                                    selectedCategory === item.name ? "white" : "black",
                            }}
                        >
                            {item.name}
                        </Text>
                    </Pressable>
                )}
            />

            <Pressable
                onPress={() =>
                    navigation.navigate("OrderDetails", {
                        category: selectedCategory,
                    })
                }
                style={{
                    backgroundColor: "tomato",
                    marginHorizontal: 20,
                    marginTop: 20,
                    padding: 15,
                    borderRadius: 10,
                    alignItems: "center",
                }}
            >
                <Text
                    style={{
                        color: "white",
                        fontWeight: "bold",
                        fontSize: 18,
                    }}
                >
                    Order Now
                </Text>
            </Pressable>

            <Text
                style={{
                    marginTop: 15,
                    marginHorizontal: 20,
                    fontSize: 16,
                }}
            >

                Selected: {selectedCategory}
            </Text>
            {/* <Pressable
                onPress={() => dispatch(addNum())}
            >
                <Text>
                 AddToList 
                </Text>
            </Pressable>

            <Text>
                count:{numbe}
            </Text> */}


        </View>
    );
}