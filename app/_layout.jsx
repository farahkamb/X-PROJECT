import { Stack } from 'expo-router';
import { LogBox } from 'react-native';

// Ignore certains warnings non critiques
LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
]);

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}