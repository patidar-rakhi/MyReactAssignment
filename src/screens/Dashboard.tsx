

// src/screens/DashboardApp.tsx
import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Button,
} from "react-native";
import { useAuth } from "../components/AuthContext";


const screens = [
  { name: "ProductList", screen: "ProductList" },
  { name: "NewsApp", screen: "NewsApp" },
  { name: "Expense", screen: "Expense" },
  { name: "WeatherScreen", screen: "WeatherScreen" },
];

const DashboardApp = ({ navigation }) => {
  const { logout } = useAuth();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome to Dashboard</Text>

      {screens.map((screen) => (
        <TouchableOpacity
          key={screen.name}
          onPress={() => navigation.navigate(screen.screen)}
          style={styles.tap}
        >
          <Text style={styles.text}>{screen.name}</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.logoutContainer}>
        <Button title="Logout" onPress={logout} color="#f33" />
      </View>
    </ScrollView>
  );
};

export default DashboardApp;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
  },
  tap: {
    backgroundColor: "#eee",
    padding: 16,
    marginVertical: 10,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
  },
  logoutContainer: {
    marginTop: 30,
    width: "100%",
  },
});
