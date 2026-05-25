import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet } from 'react-native';
import Agents from '../screens/Agents';
import Spices from '../screens/Spices';
import Bottomtabnavigation from './Bottomtabnavigation';

const Stacknavigation = () => {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name='Main' component={Bottomtabnavigation} />
        </Stack.Navigator>
    )
}

export default Stacknavigation

const styles = StyleSheet.create({})