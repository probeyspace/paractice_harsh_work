import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, FlatList, Image, SafeAreaViewBase, StyleSheet, Text, TextInput, View } from 'react-native';
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { useState } from 'react';
import { ScrollView } from 'react-native';
import AppNavigator from './navigation/AppNavigator';
import TabNavigation from './navigation/TabNavigation';

export default function App() {



  return (

//  <AppNavigator/>
    <Provider store={store}>
       <TabNavigation/>
    </Provider>

 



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
