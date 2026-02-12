import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import { View } from 'react-native';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={24} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: '#444',
        
        tabBarStyle: {
          backgroundColor: '#050505',
          borderTopWidth: 1,
          borderTopColor: '#1a1a1a',
          paddingBottom: 5,
        },
         headerShown: false,
      }}>
      
      <Tabs.Screen
        name="index"
        options={{
          title: 'Core',
          tabBarIcon: ({ color }) => <TabBarIcon name="dot-circle-o" color={color} />,
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          href: null, 
        }}
      />
    </Tabs>
  );
}