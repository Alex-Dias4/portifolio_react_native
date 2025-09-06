import {NavigationContainer} from '@react-navigation/native'
//contexto
import {BottomTabsRoutes} from './bottom-tabs.routes'

export function Routes(){
    return(
        <NavigationContainer>
            <BottomTabsRoutes />
        </NavigationContainer>
    )
}