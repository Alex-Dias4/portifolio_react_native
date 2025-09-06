import { StatusBar } from 'expo-status-bar';
import {View, Image,TouchableOpacity , StyleSheet} from 'react-native'

import * as link from '../utils/social'

import insta from '../../assets/insta.png'
import whats from '../../assets/whats.png'
import face from '../../assets/face.png'
import linkdin from '../../assets/link.png'
import git from '../../assets/github.png'

export default function Social(){
    return(
        <View style={style.conteiner}>
            <TouchableOpacity
                onPress={link.GoToInsta}
            >  
                <Image
                    source={insta}
                    style={style.icons}
                />
            </TouchableOpacity>

            <TouchableOpacity
                onPress={link.GoToWhatsapp}
            >
                <Image
                    source={whats}
                    style={style.icons}
                />
            </TouchableOpacity>
            
            <TouchableOpacity 
                onPress={link.GoToFace}
            >
                <Image
                    source={face}
                    style={style.icons}
                    />
                </TouchableOpacity>
            
            <TouchableOpacity 
            onPress={link.GoToLinkdin}
            >
                <Image
                    source={linkdin}
                    style={style.icons}
                />
            </TouchableOpacity>
            
            <TouchableOpacity 
                onPress={link.GoToGithub}
            >
                <Image
                    source={git}
                    style={style.github}
                />
            </TouchableOpacity>
            
        </View>
    )
}

const style = StyleSheet.create({
    conteiner:{
        flexDirection: 'row'
    },
    icons:{
        width: 40,
        height:40
    },
    github:{
        width:25, 
        height:25, 
        marginLeft: 12,
        marginTop:6
    }
})