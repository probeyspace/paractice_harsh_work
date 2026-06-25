import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, FlatList, Image, SafeAreaViewBase, StyleSheet, Text, TextInput, View } from 'react-native';
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { useState } from 'react';
import { ScrollView } from 'react-native';
import AppNavigator from './navigation/AppNavigator';
import TabNavigation from './navigation/TabNavigation';
import DrawerNavigation from './navigation/DrawerNavigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
export default function App() {  



  return (

//  <AppNavigator/>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <DrawerNavigation />
      </Provider>
    </GestureHandlerRootView>

 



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
