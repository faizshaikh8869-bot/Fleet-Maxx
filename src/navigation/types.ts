import type { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  Home: undefined;
  GPS: undefined;
  Maps: { vehicleId?: string; traceId?: string; traceNonce?: number; traceRange?: string } | undefined;
  Fuel: { vehicleId?: string } | undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
};
