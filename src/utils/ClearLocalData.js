import AsyncStorage from '@react-native-async-storage/async-storage';

export const removeAppData = async () => {
  try {
    await AsyncStorage.removeItem('appData');
    console.log('💾 appData removed successfully');
  } catch (error) {
    console.error('❌ Error removing appData:', error);
  }
};
