import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.daysystem.app',
  appName: 'STARK',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: {
    backgroundColor: '#0A0A0C',
    allowMixedContent: false,
  },
};

export default config;
