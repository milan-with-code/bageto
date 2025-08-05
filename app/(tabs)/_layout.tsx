import { HapticTab } from '@/components/HapticTab';
import DocumentList from '@/components/SVGComponent/DocumentList';
import Heart from '@/components/SVGComponent/Heart';
import Home from '@/components/SVGComponent/Home';
import SquareCircle from '@/components/SVGComponent/SquareCircle';
import User from '@/components/SVGComponent/User';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

export default function TabLayout() {

  return (
    <Tabs
      initialRouteName='profile'
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.charade,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
          },
          default: {
            backgroundColor: "white",
            borderTopWidth: 0,
            elevation: 0,
            paddingHorizontal: 24,
          },
        }),
        tabBarLabelStyle: {
          fontFamily: 'Inter_500Medium',
          fontSize: 12,
          lineHeight: 21,
          letterSpacing: -0.2,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home width={28} height={28} fill={color} />,
        }}
      />

      <Tabs.Screen
        name="discover"
        options={{
          title: 'Discover',
          tabBarIcon: ({ color }) => <SquareCircle width={28} height={28} fill={color} />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color }) => <DocumentList width={28} height={28} fill={color} />,
        }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{
          title: 'Wishlist',
          tabBarIcon: ({ color }) => <Heart width={28} height={28} fill={color} />,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User width={28} height={28} fill={color} />,
        }}
      />

    </Tabs>
  );
}
