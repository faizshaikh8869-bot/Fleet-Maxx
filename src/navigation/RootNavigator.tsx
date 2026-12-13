import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '@/context/AuthContext';
import type { MainTabParamList, RootStackParamList } from './types';
import { BottomTabBar } from '@/components/BottomTabBar';
import { AuthScreen } from '@/screens/AuthScreen';
import { FuelScreen } from '@/screens/FuelScreen';
import { GpsScreen } from '@/screens/GpsScreen';
import { HomeScreen } from '@/screens/HomeScreen';
import { MapsScreen } from '@/screens/MapsScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const MainTabs = createBottomTabNavigator<MainTabParamList>();

function MainNavigator() {
  return (
    <MainTabs.Navigator
      initialRouteName="Home"
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <MainTabs.Screen name="GPS" component={GpsScreen} options={{ title: 'GPS' }} />
      <MainTabs.Screen name="Maps" component={MapsScreen} options={{ title: 'Maps' }} />
      <MainTabs.Screen name="Home" component={HomeScreen} options={{ title: 'Home Overview' }} />
      <MainTabs.Screen name="Fuel" component={FuelScreen} options={{ title: 'Fuel Sensor' }} />
      <MainTabs.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
    </MainTabs.Navigator>
  );
}

export function RootNavigator() {
  const { user } = useAuth();
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <RootStack.Screen name="Main" component={MainNavigator} />
      ) : (
        <RootStack.Screen name="Auth" component={AuthScreen} />
      )}
    </RootStack.Navigator>
  );
}
