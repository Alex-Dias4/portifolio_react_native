import { StatusBar } from 'expo-status-bar';
import { View, Text, Image, StyleSheet } from 'react-native'

import perfil from '../../assets/1757098329104.jpg';
import Social from '../components/Social';
import * as link from '../utils/social'

export default function SkillScreen() {
    return (
        <View style={style.container}>
            <Image source={perfil} style={style.image} />
            <Text style={style.text}>Minha Habilidades</Text>
            <View>
                <View style={style.skill}>
                    <Text style= {style.text}>CSS </Text>
                    <Text style= {style.text}>⭐⭐⭐</Text>
                </View>
                <View style={style.skill}>
                    <Text style= {style.text}>HTML</Text>
                    <Text style= {style.text}>⭐⭐⭐</Text>
                </View>
                <View style={style.skill}>
                    <Text style= {style.text}>Node</Text>
                    <Text style= {style.text}>⭐⭐</Text>
                </View>
                <View style={style.skill}>
                    <Text style= {style.text}>REACT</Text>
                    <Text style= {style.text}>⭐⭐</Text>
                </View>
            </View>
            <View style={style.contato}>
                <Text
                    style = {[style.text, style.contatoText ]}
                    onPress={link.GoToEmail}
                    >Fala Comigo
                 </Text>
                <Social/>
            </View>
        </View>
            )
}

const style = StyleSheet.create({
    container:{
        flex:1,
        alignItems: "center",
        backgroundColor: 'black'
    },
    image:{
        width: 170,
        height: 170,
        borderRadius: 100,
        marginTop: 121,
        marginBottom: 32
    },
    text:{
        fontSize:32,
        color: '#FFF',
        marginBottom:18,
        
    },
    skill:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: 250
    },
    contato:{
        marginTop:32,
        justifyContent: 'center',
        alignItems: 'center'
    },
    contatoText:{
        textAlign: 'center',
        borderColor: '#FFF',
        paddingVertical: 12,
        paddingHorizontal: 64,
        borderWidth: 2,
        borderRadius:12
    }
    
})