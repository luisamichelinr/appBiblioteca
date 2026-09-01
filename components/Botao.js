import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function Botao({ texto, acao, cor = 'azul' }) {
    return (
        <TouchableOpacity style={[styles.botao, styles[`botao${cor}`]]} onPress={acao}>
            <Text style={[styles.texto, styles[`texto${cor}`]]}>{texto}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    botao: {
        marginRight: 10,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 30,
    },
    botaoazul: {
        backgroundColor: '#002aff'
    },

    texto: {
        fontSize: 16,
        color: 'white',
    },

    textotransparente: {
        color: '#002aff'
    }
});
