import { useState } from "react";
import { Button, Image, Text, View, } from "react-native";

export default function HomeScreen() {

    const [cachorro,setCachorro] = useState('')

    async function Gerar() {
        const response = await fetch('https://dog.ceo/api/breeds/image/random')
        const data = await response.json()
        console.log(data)
        setCachorro(data.message)
    }

    return(
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text>Home Screen</Text>
            {cachorro && <Image source={{uri: cachorro}} style={{width: 200, height:200}}/>}
            <Button title="Gerar" onPress={Gerar}/>
        </View>
    )
}