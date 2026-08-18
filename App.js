import {View} from "react-native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {NavigationContainer} from "@react-navigation/native";
import Home from "./screens/Home";

const Stack = createNativeStackNavigator()

export default function App() {
  return (
      <NavigationContainer>
          <Stack.Navigator initialRouteName={"Home"} screenOptions={{headerShown: false}}>
              <Stack.Screen name="Home" component={Home} />
          </Stack.Navigator>
      </NavigationContainer>
  )
}