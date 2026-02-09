import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { subscribeToAuthState } from '../services/auth';
import { View, ActivityIndicator, Text } from 'react-native';

export default function Index() {
  const [initializing, setInitializing] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((user) => {
      if (initializing) {
        setInitializing(false);
      }

      // Navigation basée sur l'état d'authentification
      if (user) {
        console.log('✅ User authenticated, navigating to tabs');
        router.replace('/(tabs)');
      } else {
        console.log('❌ No user, navigating to welcome');
        router.replace('/(auth)/welcome');
      }
    });

    return () => unsubscribe();
  }, [initializing]);

  // Écran de chargement pendant l'initialisation
  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center',
      backgroundColor: '#fff'
    }}>
      <ActivityIndicator size="large" color="#4CAF50" />
      <Text style={{ marginTop: 16, color: '#666', fontSize: 16 }}>
        Chargement...
      </Text>
    </View>
  );
}