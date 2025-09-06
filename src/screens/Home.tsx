import { StatusBar } from 'expo-status-bar';
import {View, Text, Button, Image, StyleSheet} from 'react-native';

import perfil from '../../assets/1757098329104.jpg';
import Social from '../components/Social';
import * as link from '../utils/social'

export default function Home({navigation}: any){
    return(
        <View style={style.container}> 
            <Image source={perfil} style={style.image}/>
            <Text style={style.text}>Alexandre Dias</Text>
            <View>
                <Text
                    style={style.socialText}
                    onPress={link.GoToLinkdin}
                    >LINKEDIN
                </Text>
                <Text
                    style={style.socialText}
                    onPress={link.GoToGithub}
                    >GITHUB
                </Text>
                <Text 
                    style={style.socialText}
                    onPress={link.GoToEmail}
                    >EMAIL
                </Text>
            </View>
            <View style={style.social}>
                <Social/>
            </View>
            
        <StatusBar style='light'/>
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
        marginBottom:18
    },
    social:{
        marginTop:81
    },
    socialText:{
        fontSize: 32,
        paddingVertical:12,
        paddingHorizontal:64,
        borderColor: '#fff',
        color: '#fff',
        borderWidth: 2,
        marginBottom: 18,
        borderRadius: 12,
        textAlign: 'center'

    }
})
