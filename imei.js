import { NativeModules, Platform } from 'react-native';

export function getImei() {
  if (Platform.OS !== 'android') {
    return Promise.reject(new Error('Not supported'));
  }
  return NativeModules.IMEI.getImei();
}

export default { getImei };
