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
import iconeUserInativo from "./assets/UsuariosAtivo.png";
import Usuarios from "./screens/Usuarios";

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

                // ESTILIZAÇÃO DA NAVBAR INTEIRA
                tabBarStyle: {
                    height: 80,          // Aumenta a altura total da barra (o padrão geralmente é ~50)
                    paddingVertical: 10,   // Cria uma folga embaixo para alinhar os ícones no centro
                    backgroundColor: '#ffffff', // Cor de fundo da barra
                    alignItems: 'center',
                    justifyContent: 'center',
                },

                tabBarIconStyle: {
                    justifyContent: 'center',   // Centraliza verticalmente
                    alignItems: 'center',       // Centraliza horizontalmente
                    height: '100%',             // Faz o contêiner usar toda a altura da barra
                    width: '100%',
                },

                tabBarIcon: ({ focused }) => {
                    let imagemOrigem;
                    let tamanhoIcone = 50

                    if (route.name === 'HomePrincipal') {
                        imagemOrigem = focused ? iconeHomeAtivo : iconeHomeInativo;
                    } else if (route.name === 'Usuário') {
                        imagemOrigem = focused ? iconeUserAtivo : iconeUserInativo;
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
            <Tab.Screen name="HomePrincipal" component={Home} options={{ title: 'Início' }} />
            <Tab.Screen name="Usuário" component={Usuarios} options={{ title: 'Usuário' }} />
        </Tab.Navigator>
    );
}



export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
                {/* Fluxo de Autenticação (Deslogado) */}
                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="CadastroUsuario" component={CadastroUsuario} />

                {/* Fluxo Principal (Logado com Abas) */}
                <Stack.Screen name="Home" component={HomeTabs} />

                {/* Fluxo de Detalhes (Abre por cima das abas) */}
                <Stack.Screen name="Detalhes" component={DetalheLivro} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
