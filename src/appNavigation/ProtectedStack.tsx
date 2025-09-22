// src/navigation/ProtectedStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DashboardApp from '../screens/Dashboard';
import ProductList from '../screens/ProductList';
import NewsApp from '../screens/NewsApp';
import Expense from '../screens/Expense';
import WeatherScreen from '../screens/WeatherScreen';
const Stack = createNativeStackNavigator();

export default function ProtectedStack() {
 
  return (
    <Stack.Navigator initialRouteName="Dashboard">
      <Stack.Screen name="Dashboard" component={DashboardApp} />
      <Stack.Screen name="ProductList" component={ProductList} />
      <Stack.Screen name="NewsApp" component={NewsApp} />
      <Stack.Screen name="Expense" component={Expense} />
      <Stack.Screen name="WeatherScreen" component={WeatherScreen} />
    </Stack.Navigator>
  );
}
