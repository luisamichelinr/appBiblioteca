import {StyleSheet, Text, TextInput, View} from "react-native";

export default function Input({label, placeholder, value, onChange, seguranca = false}) {

    return (
        <View style={styles.view}>
            <Text style={styles.titulo}>{label}</Text>
            <TextInput secureTextEntry={seguranca} style={styles.input} placeholder={placeholder} value={value} onChangeText={onChange}></TextInput>
        </View>
    )
}

const styles = StyleSheet.create({
    view: {
        paddingHorizontal: 10,
        gap: 5
    },

    input: {
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderColor: "#878787",
        borderWidth: 1,
        borderRadius: 20,

    },

    titulo: {
        fontSize: 15,
        fontWeight: "bold",
    }

})