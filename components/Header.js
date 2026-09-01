import {Image, StyleSheet, TouchableOpacity, View} from "react-native";
import Botao from "./Botao";
import Titulo from "./Titulo";

export default function Header() {
    return (
        <View style={styles.header}>
            <Titulo/>
            <View style={styles.botoes}>
                <TouchableOpacity>
                    <Image style={styles.notificacao} source={require("../assets/notificacao.png")} />
                </TouchableOpacity>
                <TouchableOpacity>
                    <Image style={styles.perfil} source={require("../assets/perfil.png")} />
                </TouchableOpacity>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({

    header: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: 10
    },

    notificacao: {
        width: 30,
        height: 30,
    },

    perfil: {
        width: 40,
        height: 40,
    },

    botoes: {
        flexDirection: "row",
        gap: 15,
        justifyContent: "center",
        alignItems: "center",
    }


})