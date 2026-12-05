import * as Network from 'expo-network';
import * as Notifications from 'expo-notifications';
import { Platform, ToastAndroid, Alert } from 'react-native';

// Configuration de l'affichage des notifications en premier plan
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// Équivalent de AccountsActivity.demanderNotifications
export async function requestNotificationPermission() {
  if (Platform.OS === 'web') return;
  try {
    await Notifications.requestPermissionsAsync();
  } catch (e) {
    // Refus toléré comme dans l'application Android d'origine
  }
}

// Équivalent de Notifier.kt
export async function notifyTransfer(texte) {
  if (Platform.OS === 'web') return;
  try {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') return;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'DemoBank',
        body: texte,
      },
      trigger: null,
    });
  } catch (e) {
    // Fallback silencieux si notifications indisponibles dans Expo Go
  }
}

// Équivalent de TransactionSyncService.kt
export async function syncTransactions() {
  try {
    const state = await Network.getNetworkStateAsync();
    const enLigne = Boolean(state.isConnected);
    console.log(`[DemoBank] Synchronisation simulee, reseau disponible = ${enLigne}`);
    return enLigne;
  } catch (e) {
    return false;
  }
}

// Équivalent du Toast Android dans OtpReceiver.kt
export function showToast(message) {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  } else {
    Alert.alert('DemoBank', message);
  }
}
