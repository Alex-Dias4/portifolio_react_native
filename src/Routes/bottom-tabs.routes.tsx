import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import { MaterialCommunityIcons} from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';

import Home from '../screens/Home'
import SkillScreen from '../screens/SkillScreen';
import { TabActions } from '@react-navigation/native';

const {Navigator, Screen} = createBottomTabNavigator()

export function BottomTabsRoutes (){
    return(
        <Navigator
        screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#ffe344ff',
            tabBarStyle:{
                backgroundColor: 'rgba(15, 15, 15, 1)000ff',
                borderTopColor: 'transparent',
            }
        }}
        >
            <Screen
                name='Main'
                component={Home}
                options={{tabBarIcon:({color, size}) =>(
                    <MaterialCommunityIcons 
                        name='home'
                        color={'#FFF'}
                        size={size}
                    />
                )}}
            />
            <Screen
                name='skill'
                component={SkillScreen}
                options={{tabBarIcon:({color, size}) =>(
                    <AntDesign 
                        name='star'
                        color={'#FFF'}
                        size={size}
                    />
                )}}
            />
        </Navigator>
    )
}