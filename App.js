import { Image } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home from "./screens/Home";
import Login from "./screens/Login";
import DetalheLivro from "./screens/DetalheLivro";
import CadastroUsuario from "./screens/CadastroUsuario";

import iconeHomeAtivo from "./assets/HomeAtivo.png";
import iconeHomeInativo from "./assets/HomeInativo.png";
import iconeUserAtivo from "./assets/UsuariosAtivo.png";
import iconeUserInativo from "./assets/UsuariosInativo.png";
import iconeCriarLivroAtivo from "./assets/LivroAtivo.png";
import iconeCriarLivroInativo from "./assets/LivroInativo.png";
import Usuarios from "./screens/Usuarios";
import CadastroLivro from "./screens/CadastroLivro";
import EdicaoLivro from "./screens/EdicaoLivro";
import EdicaoUsuario from "./screens/EdicaoUsuario";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTabs() {
  return (
      <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarShowLabel: false,
            tabBarActiveTintColor: '#002aff',
            tabBarInactiveTintColor: 'gray',

            tabBarStyle: {
              height: 80,
              paddingVertical: 10,
              backgroundColor: '#ffffff',
              alignItems: 'center',
              justifyContent: 'center',
            },

            tabBarIconStyle: {
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
              width: '100%',
            },

            tabBarIcon: ({ focused }) => {
              let imagemOrigem;
              let tamanhoIcone = 50

              if (route.name === 'Home') {
                imagemOrigem = focused ? iconeHomeAtivo : iconeHomeInativo;
              } else if (route.name === 'Usuário') {
                imagemOrigem = focused ? iconeUserAtivo : iconeUserInativo;
              } else if (route.name === 'Livro') {
                  imagemOrigem = focused ? iconeCriarLivroAtivo : iconeCriarLivroInativo;
              }

              return (
                  <Image
                      source={imagemOrigem}
                      style={{
                        width: tamanhoIcone,
                        height: tamanhoIcone,
                        resizeMode: 'contain'
                      }}
                  />
              );
            }
          })}
      >
          <Tab.Screen name="Home" component={Home} options={{ title: 'Início' }} />
          <Tab.Screen name="Livro" component={CadastroLivro} options={{title: 'Criar livro'}}/>
          <Tab.Screen name="Usuário" component={Usuarios} options={{ title: 'Usuário' }} />


      </Tab.Navigator>
  );
}



export default function App() {
  return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="CadastroUsuario" component={CadastroUsuario} />

          <Stack.Screen name="Home" component={HomeTabs} />

          <Stack.Screen name="Detalhes" component={DetalheLivro} />
            <Stack.Screen name="EdicaoLivro" component={EdicaoLivro} />
            <Stack.Screen name="EdicaoUsuario" component={EdicaoUsuario} />

        </Stack.Navigator>
      </NavigationContainer>
  );
}
