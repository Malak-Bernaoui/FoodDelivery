import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEYS = {
  AUTH: '@food/auth',
  CART: '@food/cart',
  FAVORITES: '@food/favorites',
  ORDERS: '@food/orders',
};

export async function saveItem(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('Erreur de sauvegarde', key, e);
  }
}

export async function getItem(key) {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (e) {
    console.warn('Erreur de lecture', key, e);
    return null;
  }
}

export async function removeItem(key) {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.warn('Erreur de suppression', key, e);
  }
}