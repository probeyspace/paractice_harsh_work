import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";

import Home from "../screens/Home";
import Profile from "../screens/Profile";

import CustomDrawer from "../component/CustomDrawer";
import OrderDetails from "../component/OrderDetails";

const Drawer = createDrawerNavigator();

export default function DrawerNavigation() {
  return (
   
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawer {...props} />}
      >
        <Drawer.Screen
          name="Home"
          component={Home}
        />

        <Drawer.Screen
          name="Profile"
          component={Profile}
        />

        <Drawer.Screen
               name="OrderDetails"
          component={OrderDetails}/>
        
      </Drawer.Navigator>
  
  );
}