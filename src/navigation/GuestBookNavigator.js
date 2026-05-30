import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import WelcomeScreen from '../screens/guestbook/WelcomeScreen';
import HouseGuideScreen from '../screens/guestbook/HouseGuideScreen';
import AmenitiesScreen from '../screens/guestbook/AmenitiesScreen';
import LocalGuideScreen from '../screens/guestbook/LocalGuideScreen';
import ContactScreen from '../screens/guestbook/ContactScreen';
import { clientConfig } from '../config/clientConfig';

const { colors } = clientConfig;
const Tab = createBottomTabNavigator();

export default function GuestBookNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#9BA5B4',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: 4,
          paddingTop: 4,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'HouseGuide':
              iconName = focused ? 'book' : 'book-outline';
              break;
            case 'Amenities':
              iconName = focused ? 'star' : 'star-outline';
              break;
            case 'LocalGuide':
              iconName = focused ? 'map' : 'map-outline';
              break;
            case 'Contact':
              iconName = focused ? 'chatbubble' : 'chatbubble-outline';
              break;
            default:
              iconName = 'ellipse-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={WelcomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="HouseGuide"
        component={HouseGuideScreen}
        options={{ tabBarLabel: 'House Guide' }}
      />
      <Tab.Screen
        name="Amenities"
        component={AmenitiesScreen}
        options={{ tabBarLabel: 'Amenities' }}
      />
      <Tab.Screen
        name="LocalGuide"
        component={LocalGuideScreen}
        options={{ tabBarLabel: 'Local Guide' }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{ tabBarLabel: 'Contact' }}
      />
    </Tab.Navigator>
  );
}
