import type { AppEnv, AppEnvName } from './types';

const appEnv: AppEnvName = __DEV__ ? 'development' : 'production';

export const env: AppEnv = {
  appEnv,
  appName: 'RNCrash',
  apiBaseUrl: 'https://api.rncrash.local',
  iosBundleId: 'com.rncrash.app',
};

export type { AppEnv, AppEnvName } from './types';
