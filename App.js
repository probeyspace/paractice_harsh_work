import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, FlatList, Image, SafeAreaViewBase, StyleSheet, Text, TextInput, View } from 'react-native';
import Home from './components/Home';
import Profile from './components/Profile';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function App() {
  const [name, setName] = useState('');
  const data = [
    { id: '1', name: 'Harsh' },
    { id: '2', name: 'Rahul' },
  ];



  return (

    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={Home}
        />

        <Stack.Screen
          name="Profile"
          component={Profile}
        />

      </Stack.Navigator>
    </NavigationContainer>


    // <View style={styles.container}>

    //   <Text style={{ fontSize: 30, fontWeight: 500, display: 'flex', justifyContent: 'center', marginTop: "20", textAlign: 'center', alignItems: 'center', backgroundColor: 'yellow', borderRadius: 10 }}>
    //     React-Native-App
    //   </Text>
    //   <View style={{ alignItems: 'center' }}>
    //     <Image
    //       source={{
    //         uri: 'https://res.cloudinary.com/dumjuhrob/image/upload/v1776843485/Begin_Your_Ritual_nbppbj.png',
    //       }}
    //       style={{
    //         width: 100,
    //         height: 100,
    //         marginTop: 20,

    //       }}
    //     />
    //   </View>
    //   <StatusBar style="auto" />
    //   <View style={styles.text}>
    //     <Home />
    //   </View>


    //   <TextInput
    //     value={name}
    //     onChangeText={setName}
    //     placeholder="Enter Name"
    //     style={{
    //       placeholder: "black"
    //     }}

    //   />


    //   <ScrollView>
    //     <Text>Item 1</Text>
    //     <Text>Item 2</Text>
    //     <Text>Item 3</Text>
    //   </ScrollView>



    //   <FlatList
    //     style={{
    //       marginTop: 10
    //     }}
    //     data={data}
    //     keyExtractor={(item) => item.id}
    //     renderItem={({ item }) => (
    //       <Text style={{

    //       }} >{item.name}</Text>
    //     )}
    //   />
    // </View>


  );
}


const styles = StyleSheet.create({
  container: {

    backgroundColor: '#fff',

  },
  text: {
    margin: 60,
  }
});
