import {StyleSheet, Text, View} from "react-native";

export default function Titulo() {

    return (
        <View style={styles.view}>
            <Text style={styles.titulo}>SENAI</Text>
            <Text style={styles.span}>Book</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    view: {
        flexDirection: "row",
        gap: 10,
        paddingHorizontal: 10
    },

    titulo: {
        fontSize: 40,
        fontWeight: 900,
        marginBottom: 10,
        fontStyle: 'italic',
        color: '#002aff',
    },

    span: {
        fontSize: 40,
        fontWeight: 700,

    }

})