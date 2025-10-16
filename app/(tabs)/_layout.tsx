import { Ionicons, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from 'expo-router';
import React from 'react';

export default function _layout() {
  return (
    <Tabs screenOptions={{headerShown:false}}>
        <Tabs.Screen name='home'
        options={{
            title:"Dashbaord",
            tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
        }}
        />
        <Tabs.Screen name='partis'
        options={{
            title:"Parties",
            tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" color={color} size={size} />
          ),
        }}
        />
        <Tabs.Screen name='ai'
        options={{
            title:"AI",
            tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="robot-outline" size={22} color="#666" />
          ),
        }}
        />
        <Tabs.Screen name='item'
        options={{
            title:"Items",
            tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="grid-view" size={22} color="#B0B0B0" />
          ),
        }}
        />
        <Tabs.Screen name='offer'
        options={{
            title:"For You",
            tabBarIcon: ({ color, size }) => (
            <Ionicons name="sparkles-outline" size={22} color="#666" />

          ),
        }}
        />
    </Tabs>
  )
}