import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SkeletonWeather = () => (
  <SkeletonPlaceholder>
    <SkeletonPlaceholder.Item flexDirection="column" alignItems="center">
      <SkeletonPlaceholder.Item width={120} height={120} borderRadius={60} />
      <SkeletonPlaceholder.Item width={200} height={20} marginTop={10} />
      <SkeletonPlaceholder.Item width={150} height={20} marginTop={10} />
    </SkeletonPlaceholder.Item>
  </SkeletonPlaceholder>
);

const WeatherScreen = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [locationError, setLocationError] = useState(null);

  const apiKey = '62357dcbc19b07294292d4f728446b84';

  // 👇 Request location permission for Android
  const requestAndroidPermission = async () => {
    if (Platform.OS !== 'android') return true;
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Permission error:', err);
      return false;
    }
  };

  const requestLocation = async () => {
    const hasPermission = await requestAndroidPermission();
    if (!hasPermission) {
      setLocationError('Location permission denied');
      setIsLoading(false);
      return;
    }

    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        console.log('Location:', latitude, longitude);
        fetchWeatherData(latitude, longitude);
      },
      (error) => {
        console.log('Geolocation error:', error);
        setLocationError('Failed to get location');
        setIsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  const fetchWeatherData = async (latitude, longitude) => {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

    try {
      const response = await axios.get(url);
      console.log('Weather API Response:', response.data);
      setWeatherData(response.data);
      cacheWeatherData(response.data);
    } catch (error) {
      console.error('API fetch error:', error.response?.data || error.message);
      setLocationError('Failed to fetch weather data');
    } finally {
      setIsLoading(false);
    }
  };

  const cacheWeatherData = async (data) => {
    try {
      const expiration = new Date().getTime() + 15 * 60 * 1000; // 15 minutes
      await AsyncStorage.setItem('weatherData', JSON.stringify({ data, expiration }));
    } catch (error) {
      console.error('Error caching data:', error);
    }
  };

  const getCachedWeatherData = async () => {
    try {
      const cachedData = await AsyncStorage.getItem('weatherData');
      if (!cachedData) return null;

      const parsedData = JSON.parse(cachedData);
      const { data, expiration } = parsedData;

      if (new Date().getTime() > expiration) {
        console.log('Cached data expired');
        return null;
      }

      console.log('Using cached data');
      return data;
    } catch (error) {
      console.error('Error reading cached data:', error);
      return null;
    }
  };

  useEffect(() => {
    const fetchWeather = async () => {
      setIsLoading(true);
      setLocationError(null);

      const cachedData = await getCachedWeatherData();

      if (cachedData) {
        setWeatherData(cachedData);
        setIsLoading(false);
      } else {
        requestLocation();
      }
    };

    fetchWeather();

    const interval = setInterval(() => {
      requestLocation();
    }, 15 * 60 * 1000); // refresh every 15 minutes

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <SkeletonWeather />
      ) : locationError ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{locationError}</Text>
          <Button title="Retry" onPress={requestLocation} />
        </View>
      ) : (
        <View style={styles.weatherContainer}>
          <Text style={styles.cityName}>{weatherData?.name || 'N/A'}</Text>
          <Text style={styles.temperature}>{weatherData?.main?.temp ?? 'N/A'}°C</Text>
          <Text style={styles.condition}>{weatherData?.weather?.[0]?.description || 'N/A'}</Text>
          <Text style={styles.humidity}>Humidity: {weatherData?.main?.humidity ?? 'N/A'}%</Text>
          <Text>Pressure: {weatherData?.main?.pressure ?? 'N/A'} hPa</Text>
          <Text>Wind Speed: {weatherData?.wind?.speed ?? 'N/A'} m/s</Text>
          <Text>Cloudiness: {weatherData?.clouds?.all ?? 'N/A'}%</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  weatherContainer: {
    alignItems: 'center',
  },
  cityName: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  temperature: {
    fontSize: 40,
    marginTop: 10,
  },
  condition: {
    fontSize: 18,
    marginTop: 10,
  },
  humidity: {
    fontSize: 16,
    marginTop: 10,
  },
  errorContainer: {
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    marginBottom: 10,
  },
});

export default WeatherScreen;
