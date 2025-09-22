import AsyncStorage from '@react-native-async-storage/async-storage';


export async function saveToCache(key: string, value: unknown): Promise<void> {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (error) {
    console.error('Error in saving', error);
  }
}


export async function getFromCache<T>(key: string): Promise<T | null> {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    if (jsonValue != null) {
      return JSON.parse(jsonValue) as T;
    }
    return null;
  } catch (error) {
    console.error('Error', error);
    return null;
  }
}


export async function clearCache(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('Error clearing AsyncStorage:', error);
  }
}
