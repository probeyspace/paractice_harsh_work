import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Profile from '../screens/Profile';
import Home from '../screens/Home';
import DrawerNavigation from './DrawerNavigation';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
     <NavigationContainer>
   <Stack.Navigator screenOptions={{ headerShown: false }}>


      <Stack.Screen  
          name="Main"
          component={DrawerNavigation}
          
        />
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

  )
}

export default AppNavigator
