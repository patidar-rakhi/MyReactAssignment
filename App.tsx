/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 */

import { enableScreens } from 'react-native-screens';
enableScreens();

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/appNavigation/AppNavigation';
import { AuthProvider } from './src/components/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
  