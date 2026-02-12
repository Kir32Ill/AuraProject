import { Platform } from 'react-native';

const DEV_IP = '192.168.78.173'; 

export const API_URL = Platform.select({
  android: `http://${DEV_IP}:3001`,
  ios: `http://${DEV_IP}:3001`,
  default: 'http://localhost:3001',
});
