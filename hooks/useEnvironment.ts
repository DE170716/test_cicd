import Constants from 'expo-constants';

interface EnvironmentConfig {
  apiBaseUrl: string;
  apiKey: string;
  environment: string;
}

export const useEnvironment = (): EnvironmentConfig => {
  const extra = Constants.expoConfig?.extra as any;
  
  return {
    apiBaseUrl: extra?.apiBaseUrl || 'https://api.example.com',
    apiKey: extra?.apiKey || '',
    environment: extra?.environment || 'development',
  };
};
