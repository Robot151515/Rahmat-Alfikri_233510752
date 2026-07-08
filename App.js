import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Import Screens
import RingkasanScreen from './src/screens/RingkasanScreen';
import PertemuanScreen from './src/screens/PertemuanScreen';
import JadwalScreen from './src/screens/JadwalScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Ringkasan') {
                iconName = focused ? 'book' : 'book-outline';
              } else if (route.name === 'Pertemuan') {
                iconName = focused ? 'list' : 'list-outline';
              } else if (route.name === 'Jadwal') {
                iconName = focused ? 'calendar' : 'calendar-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#4F46E5',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
              paddingBottom: 5,
              paddingTop: 5,
              height: 60,
              backgroundColor: '#FFFFFF',
              borderTopWidth: 0,
              elevation: 10,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
            }
          })}
        >
          <Tab.Screen name="Ringkasan" component={RingkasanScreen} options={{ title: 'Matkul' }} />
          <Tab.Screen name="Pertemuan" component={PertemuanScreen} />
          <Tab.Screen name="Jadwal" component={JadwalScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
