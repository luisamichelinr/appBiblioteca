import {View} from "react-native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {NavigationContainer} from "@react-navigation/native";
import Home from "./screens/Home";
import Login from "./screens/Login";
import DetalheLivro from "./screens/DetalheLivro";
import CadastroUsuario from "./screens/CadastroUsuario";

const Stack = createNativeStackNavigator()

export default function App() {
  return (
      <NavigationContainer>
          <Stack.Navigator initialRouteName={"Login"} screenOptions={{headerShown: false}}>
              <Stack.Screen name="Login" component={Login} />
              <Stack.Screen name="Home" component={Home} />
              <Stack.Screen name="Detalhes" component={DetalheLivro} />
              <Stack.Screen name="Cadastro de usuário" component={CadastroUsuario} />
          </Stack.Navigator>
      </NavigationContainer>
  )
}