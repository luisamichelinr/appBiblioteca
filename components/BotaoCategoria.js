import {Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {buscarLivrosCategoria} from "../services/livros/buscarLivrosCategoria";

export default function BotaoCategoria({ categoria, setLivros }) {
    return (
        <TouchableOpacity style={styles.botao} onPress={function (){
            buscarLivrosCategoria(setLivros, categoria);
        }} key={categoria}>
            <Text style={styles.texto}>{categoria}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    botao: {
        marginRight: 10,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: '#002aff',
        backgroundColor: '#e4ebff',
    },

    texto: {
        fontSize: 15,
        color: '#002aff',
    }

})