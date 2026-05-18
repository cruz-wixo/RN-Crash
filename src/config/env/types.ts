export type AppEnvName = 'development' | 'staging' | 'production';

export interface AppEnv {
  appEnv: AppEnvName;
  appName: string;
  apiBaseUrl: string;
  iosBundleId: string;
}
