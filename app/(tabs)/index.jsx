import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Image,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { getAllCars } from '../../services/firebase';
import Colors from '../../constants/Colors';
import CarCard from '../../components/CarCard';
import QuickStatsCard from '../../components/QuickStatsCard';

export default function HomeScreen() {
  const router = useRouter();
  const [cars, setCars] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [weather, setWeather] = useState({
    temp: 28,
    humidity: 62,
    windSpeed: 12,
    condition: 'sunny',
    time: '08:45'
  });

  useEffect(() => {
    loadCars();
    const timer = setInterval(() => {
      const now = new Date();
      setWeather(prev => ({
        ...prev,
        time: now.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: false 
        })
      }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const loadCars = async () => {
    try {
      const carsData = await getAllCars();
      setCars(carsData);
    } catch (error) {
      console.error('Error loading cars:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCars();
    setRefreshing(false);
  };

  const activeBots = cars.filter(car => car.status === 'active').length;
  const totalTasks = 12;
  const completedTasks = 8;
  const avgPower = cars.length > 0 
    ? Math.round(cars.reduce((sum, car) => sum + car.battery, 0) / cars.length)
    : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <LinearGradient
        colors={[Colors.headerGradientStart, Colors.headerGradientEnd]}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="menu" size={24} color={Colors.white} />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>AgriFleet</Text>
          
          <TouchableOpacity style={styles.profileButton}>
            <Image
              source={{ uri: 'https://ui-avatars.com/api/?name=Mohamed&background=4CAF50&color=fff' }}
              style={styles.profileImage}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.weatherWidget}>
          <View style={styles.weatherLeft}>
            <View style={styles.weatherIconContainer}>
              <Ionicons 
                name={weather.condition === 'sunny' ? 'sunny' : 'partly-sunny'} 
                size={40} 
                color="#FDB813" 
              />
            </View>
            <View style={styles.weatherInfo}>
              <Text style={styles.weatherTemp}>{weather.temp}°C</Text>
              <Text style={styles.weatherLocation}>
                <Ionicons name="location" size={12} color={Colors.white} />
                {' Essaouira, Morocco'}
              </Text>
            </View>
          </View>

          <View style={styles.weatherRight}>
            <View style={styles.weatherDetail}>
              <Ionicons name="water" size={16} color={Colors.white} />
              <Text style={styles.weatherDetailText}>{weather.humidity}%</Text>
            </View>
            <View style={styles.weatherDetail}>
              <Ionicons name="speedometer" size={16} color={Colors.white} />
              <Text style={styles.weatherDetailText}>{weather.windSpeed} km/h</Text>
            </View>
            <View style={styles.weatherDetail}>
              <Ionicons name="time" size={16} color={Colors.white} />
              <Text style={styles.weatherDetailText}>{weather.time}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.statsGrid}>
          <QuickStatsCard
            icon="hardware-chip"
            value={`${activeBots}/${cars.length}`}
            label="Active Bots"
            color={Colors.primary}
          />
          <QuickStatsCard
            icon="map"
            value="12.5 ha"
            label="Today"
            color="#2196F3"
          />
          <QuickStatsCard
            icon="clipboard"
            value={`${completedTasks}/${totalTasks}`}
            label="Tasks"
            color="#FF9800"
          />
          <QuickStatsCard
            icon="battery-charging"
            value={`${avgPower}%`}
            label="Avg Power"
            color={Colors.primary}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Fleet Status</Text>
            <TouchableOpacity onPress={() => router.push('/map')}>
              <Text style={styles.viewAllLink}>View All →</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.cardsContainer}>
            {cars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                onPress={() => router.push(`/car/${car.id}`)}
              />
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
  },
  profileButton: {
    width: 40,
    height: 40,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  weatherWidget: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  weatherLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherIconContainer: {
    marginRight: 12,
  },
  weatherInfo: {
    justifyContent: 'center',
  },
  weatherTemp: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.white,
  },
  weatherLocation: {
    fontSize: 12,
    color: Colors.white,
    marginTop: 4,
  },
  weatherRight: {
    alignItems: 'flex-end',
  },
  weatherDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  weatherDetailText: {
    fontSize: 12,
    color: Colors.white,
    marginLeft: 5,
  },
  content: {
    flex: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 15,
    gap: 10,
  },
  section: {
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  viewAllLink: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  cardsContainer: {
    gap: 12,
  },
});
