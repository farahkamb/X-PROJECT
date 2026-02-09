import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Animated,
  Dimensions,
  StatusBar,
  Platform,
  Image,
} from 'react-native';
import MapView, { Marker, Polygon } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import MapPopup from '../../components/MapPopup';
import FleetOverview from '../../components/FleetOverview';

// =====================================================
// IMPORT DES DONNÉES LOCALES (PAS DE FIRESTORE)
// =====================================================
import {
  getAllRobots,
  getAllZones,
  getBaseStation,
  getActiveRobots,
} from '../../services/mapDataService';

const { width, height } = Dimensions.get('window');

// Enhanced Marker with pulse animation
const RobotMarker = ({ robot, onPress, isSelected }) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (robot.status === 'active') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.3,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [robot.status]);

  return (
    <Marker
      coordinate={robot.position}
      onPress={onPress}
      anchor={{ x: 0.5, y: 0.5 }}
    >
      <View style={styles.markerContainer}>
        {/* Pulse rings for active robots */}
        {robot.status === 'active' && (
          <>
            <Animated.View
              style={[
                styles.pulseRing,
                {
                  backgroundColor: robot.color + '30',
                  transform: [{ scale: pulseAnim }],
                  opacity: pulseAnim.interpolate({
                    inputRange: [1, 1.3],
                    outputRange: [0.6, 0],
                  }),
                },
              ]}
            />
            <Animated.View
              style={[
                styles.pulseRing,
                {
                  backgroundColor: robot.color + '20',
                  transform: [
                    {
                      scale: pulseAnim.interpolate({
                        inputRange: [1, 1.3],
                        outputRange: [1.2, 1.6],
                      }),
                    },
                  ],
                  opacity: pulseAnim.interpolate({
                    inputRange: [1, 1.3],
                    outputRange: [0.4, 0],
                  }),
                },
              ]}
            />
          </>
        )}

        {/* Robot marker */}
        <View
          style={[
            styles.marker,
            {
              backgroundColor: robot.color,
              transform: [{ scale: isSelected ? 1.2 : 1 }],
            },
          ]}
        >
          <Ionicons name={robot.icon} size={24} color="#fff" />
        </View>

        {/* Charging indicator */}
        {robot.status === 'charging' && (
          <View style={styles.chargingBadge}>
            <Ionicons name="flash" size={12} color="#FFD700" />
          </View>
        )}

        {/* Callout label */}
        <View style={[styles.markerLabel, { backgroundColor: robot.color }]}>
          <Text style={styles.markerLabelText}>MARKER {robot.id}</Text>
          <Text style={styles.markerLabelSubtext}>{robot.name}</Text>
          <Text style={styles.markerLabelCoords}>
            {robot.position.latitude.toFixed(4)}°N,{' '}
            {Math.abs(robot.position.longitude).toFixed(4)}°W
          </Text>
        </View>
      </View>
    </Marker>
  );
};

export default function MapScreen() {
  const mapRef = useRef(null);
  const [selectedBot, setSelectedBot] = useState(null);
  const [showOverview, setShowOverview] = useState(true);
  const slideAnim = useRef(new Animated.Value(1)).current;
  const [mapReady, setMapReady] = useState(false);

  // =====================================================
  // UTILISATION DES DONNÉES LOCALES (PAS DE FIRESTORE)
  // =====================================================
  const robots = getAllRobots();
  const zones = getAllZones();
  const baseStation = getBaseStation();
  const activeRobots = getActiveRobots();

  useEffect(() => {
    console.log('[Map] Chargement des données locales...');
    console.log('[Map] Robots chargés:', robots.length);
    console.log('[Map] Zones chargées:', zones.length);
    console.log('[Map] Robots actifs:', activeRobots.length);
    console.log('[Map] Robots data:', JSON.stringify(robots, null, 2));
  }, []);

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: showOverview ? 1 : 0,
      useNativeDriver: true,
      tension: 50,
      friction: 8,
    }).start();
  }, [showOverview]);

  const handleMarkerPress = (robot) => {
    console.log('[Map] Marker pressed:', robot.name);
    setSelectedBot(robot);
    if (mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: robot.position.latitude,
          longitude: robot.position.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        },
        300
      );
    }
  };

  const handleRecenter = () => {
    if (mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: 31.6300,
          longitude: -7.9815,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        500
      );
    }
  };

  const handleMapReady = () => {
    console.log('[Map] Map is ready!');
    setMapReady(true);
  };

  return (
    <View style={styles.container}>
      {/* Header simplifié - SANS icônes notifications et settings */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="chevron-back" size={24} color="#333" />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Fleet Map</Text>
            <Text style={styles.headerSubtitle}>
              {activeRobots.length} Active • {robots.length} Total
            </Text>
          </View>

          {/* ESPACE VIDE pour équilibrer le layout (pas d'icônes) */}
          <View style={styles.headerRight} />
        </View>
      </View>

      {/* Map Container */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={{
            latitude: 31.6300,
            longitude: -7.9815,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          onMapReady={handleMapReady}
          showsUserLocation={false}
          showsMyLocationButton={false}
          showsCompass={true}
          toolbarEnabled={false}
          mapType="standard"
          loadingEnabled={true}
          loadingIndicatorColor="#4CAF50"
          loadingBackgroundColor="#f5f5f5"
        >
          {/* Zone Polygons - TOUJOURS AFFICHÉS */}
          {zones.map((zone) => (
            <Polygon
              key={zone.id}
              coordinates={zone.coordinates}
              fillColor={zone.color}
              strokeColor={zone.strokeColor}
              strokeWidth={2}
            />
          ))}

          {/* Zone Labels - TOUJOURS AFFICHÉS */}
          {zones.map((zone) => {
            const centerLat =
              zone.coordinates.reduce((sum, coord) => sum + coord.latitude, 0) /
              zone.coordinates.length;
            const centerLng =
              zone.coordinates.reduce((sum, coord) => sum + coord.longitude, 0) /
              zone.coordinates.length;

            return (
              <Marker
                key={`label-${zone.id}`}
                coordinate={{ latitude: centerLat, longitude: centerLng }}
                anchor={{ x: 0.5, y: 0.5 }}
              >
                <View
                  style={[
                    styles.zoneLabel,
                    {
                      backgroundColor: zone.color,
                      borderColor: zone.strokeColor,
                    },
                  ]}
                >
                  <Text
                    style={[styles.zoneLabelText, { color: zone.strokeColor }]}
                  >
                    {zone.name}
                  </Text>
                  <Text
                    style={[styles.zoneLabelArea, { color: zone.strokeColor }]}
                  >
                    {zone.area}
                  </Text>
                </View>
              </Marker>
            );
          })}

          {/* Base Station Marker - TOUJOURS AFFICHÉ */}
          <Marker
            coordinate={baseStation.position}
            anchor={{ x: 0.5, y: 0.5 }}
          >
            <View style={styles.baseStation}>
              <Ionicons name="home" size={16} color="#4CAF50" />
              <Text style={styles.baseStationText}>Base Station</Text>
              <View style={styles.baseStationDistance}>
                <Text style={styles.baseStationDistanceText}>100m</Text>
              </View>
            </View>
          </Marker>

          {/* Robot Markers - TOUJOURS AFFICHÉS */}
          {robots.map((robot) => (
            <RobotMarker
              key={robot.id}
              robot={robot}
              onPress={() => handleMarkerPress(robot)}
              isSelected={selectedBot?.id === robot.id}
            />
          ))}
        </MapView>

        {/* Map Controls - Right Side */}
        <View style={styles.controlButtons}>
          <TouchableOpacity style={styles.controlButton} onPress={handleRecenter}>
            <Ionicons name="locate" size={24} color="#333" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <Ionicons name="add" size={24} color="#333" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <Ionicons name="remove" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Toggle Button */}
        <TouchableOpacity
          style={styles.overviewToggleButton}
          onPress={() => setShowOverview(!showOverview)}
        >
          <Ionicons
            name={showOverview ? 'chevron-forward' : 'chevron-back'}
            size={20}
            color="#666"
          />
        </TouchableOpacity>

        {/* Fleet Overview Panel - Bottom Right */}
        <Animated.View
          style={[
            styles.overviewContainer,
            {
              transform: [
                {
                  translateX: slideAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [400, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <FleetOverview robots={robots} />
        </Animated.View>

        {/* Robot Popup when selected */}
        {selectedBot && <MapPopup robot={selectedBot} onClose={() => setSelectedBot(null)} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    paddingTop: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight + 10,
    paddingBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  headerRight: {
    width: 40, // Même largeur que backButton pour équilibrer
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  marker: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  chargingBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  markerLabel: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  markerLabelText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
  },
  markerLabelSubtext: {
    fontSize: 9,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginTop: 2,
  },
  markerLabelCoords: {
    fontSize: 8,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 2,
  },
  controlButtons: {
    position: 'absolute',
    right: 16,
    top: Platform.OS === 'ios' ? 110 : 90,
    gap: 12,
    zIndex: 5,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  zoneLabel: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1.5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  zoneLabelText: {
    fontSize: 12,
    fontWeight: '700',
  },
  zoneLabelArea: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  baseStation: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  baseStationText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#333',
  },
  baseStationDistance: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  baseStationDistanceText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#4CAF50',
  },
  overviewToggleButton: {
    position: 'absolute',
    bottom: 32,
    right: 324,
    zIndex: 12,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  overviewContainer: {
    position: 'absolute',
    bottom: 20,
    right: 16,
    width: 300,
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
});