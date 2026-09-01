import {Alert, Button, StyleSheet, View} from "react-native";
import {getBiometria} from "../services/usuarios/getBiometria";

export default function Teste() {
    async function testarBiometria() {
        var biometria = await getBiometria()
        if (biometria) {
            Alert.alert("Biometria sucesso")
        } else {
            Alert.alert("Erro na biometria")
        }
    }

    return (
        <View style={styles.container}>
            <Button title={"Testar biometria"} onPress={testarBiometria}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    }

})