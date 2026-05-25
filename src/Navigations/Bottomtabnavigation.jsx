import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet } from 'react-native';
import Home from '../screens/Home';
import Inquiry from '../screens/Inquiry';
import Profile from '../screens/Profile';
import { createStackNavigator } from '@react-navigation/stack';
import Agents from '../screens/Agents';
import Spices from '../screens/Spices';
import AgentProfiles from '../screens/AgentProfiles';
import Productdetails from '../screens/Productdetails';
import Inquirydetails from '../screens/Inquirydetails';
import Sendinquiry from '../screens/Sendinquiry';
import Inquirysubmit from '../screens/Inquirysubmit';
import Customerprofile from '../screens/Customerprofile'
import Ionicons from '@expo/vector-icons/Ionicons';
import Octicons from '@expo/vector-icons/Octicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const Bottomtabnavigation = () => {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: '#fff',
        height: 78,
        borderWidth: 1,
      },
      tabBarActiveTintColor: '#004532',
      tabBarInactiveTintColor: '#c1c1c1',
      tabBarActiveBackgroundColor: '#C6E8D4',

      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '500',
        marginBottom: 4,
      },
      tabBarItemStyle: {
        marginHorizontal: 10,
        marginVertical: 8,
        borderRadius: 25,
        paddingTop: 8

      }
    }} initialRouteName='Profile'>
      <Tab.Screen name='Home' component={Homestack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size, focused }) => (
            <Octicons name={focused ? "home-fill" : "home"} size={24} color={color} />
          )
        }}
      />
      <Tab.Screen name='Inquiry' component={Inquirystack}
        options={{
          tabBarLabel: 'Inquiries',
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons name={focused ? "message" : "message-outline"} size={24} color={color} />
          )
        }}
      />
      <Tab.Screen name='Profile' component={Profilestack}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ size, color, focused }) => (
            <Ionicons name={focused ? "person" : "person-outline"} size={24} color={color} />
          )
        }}
      />
    </Tab.Navigator>

  )
}


const Homestack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name='Homestack' component={Home} />
      <Stack.Screen name='Agents' component={Agents} />
      <Stack.Screen name='Spices' component={Spices} />
      <Stack.Screen name='AgentProfiles' component={AgentProfiles} />
      <Stack.Screen name='Productdetails' component={Productdetails} />
      <Stack.Screen name='Inquirydetails' component={Inquirydetails} />
    </Stack.Navigator>
  )
}
const Inquirystack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name='Sendinquiry' component={Sendinquiry} />
      <Stack.Screen name='Inquirysubmit' component={Inquirysubmit} />
      <Stack.Screen name='Inquirydetails' component={Inquirydetails} />
      <Stack.Screen name='Inquirystack' component={Inquiry} />
    </Stack.Navigator>
  )
}

const Profilestack = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name='Profilemain' component={Profile} />
      <Stack.Screen name='Customerprofile' component={Customerprofile} />
    </Stack.Navigator>
  )
}

export default Bottomtabnavigation

const styles = StyleSheet.create({})