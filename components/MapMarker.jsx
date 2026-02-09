import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Text } from 'react-native';
import { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';

export default function MapMarker({ robot, onPress, isSelected }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Pulse animation for active robots
    if (robot.status === 'active') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.4,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [robot.status]);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isSelected ? 1.3 : 1,
      useNativeDriver: true,
      tension: 50,
      friction: 5,
    }).start();
  }, [isSelected]);

  const getIconName = () => {
    switch (robot.type) {
      case 'pesticide': return 'water-outline';
      case 'water': return 'water';
      case 'seeds': return 'leaf';
      case 'sensors': return 'pulse';
      default: return 'radio-outline';
    }
  };

  const getStatusColor = () => {
    switch (robot.status) {
      case 'active': return robot.color;
      case 'idle': return '#FFC107';
      case 'charging': return '#2196F3';
      case 'error': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  return (
    <Marker
      coordinate={robot.position}
      onPress={onPress}
      anchor={{ x: 0.5, y: 0.5 }}
      tracksViewChanges={false}
    >
      <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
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
                    inputRange: [1, 1.4],
                    outputRange: [0.6, 0],
                  }),
                },
              ]}
            />
            <Animated.View
              style={[
                styles.pulseRing,
                styles.pulseRingSecondary,
                {
                  backgroundColor: robot.color + '20',
                  transform: [{ scale: pulseAnim }],
                  opacity: pulseAnim.interpolate({
                    inputRange: [1, 1.4],
                    outputRange: [0.4, 0],
                  }),
                },
              ]}
            />
          </>
        )}

        {/* Main marker */}
        <View style={[styles.marker, { backgroundColor: getStatusColor() }]}>
          <Ionicons name={getIconName()} size={24} color="#fff" />
          
          {/* Status indicator dot */}
          <View style={[styles.statusDot, { backgroundColor: robot.status === 'active' ? '#4CAF50' : '#FFC107' }]} />
        </View>

        {/* Robot label */}
        <View style={styles.labelContainer}>
          <View style={[styles.label, { backgroundColor: robot.color }]}>
            <Text style={styles.labelText}>MARKER {robot.id}</Text>
            <Text style={styles.labelSubtext}>{robot.name}</Text>
            <Text style={styles.labelCoords}>
              {robot.position.latitude.toFixed(4)}°N, {Math.abs(robot.position.longitude).toFixed(4)}°W
            </Text>
          </View>
          <View style={[styles.labelArrow, { borderTopColor: robot.color }]} />
        </View>

        {/* Task progress indicator for active robots */}
        {robot.status === 'active' && robot.taskProgress > 0 && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBackground}>
              <View style={[styles.progressBar, { width: `${robot.taskProgress}%`, backgroundColor: robot.color }]} />
            </View>
            <View style={[styles.progressBadge, { backgroundColor: robot.color }]}>
              <Text style={styles.progressText}>{robot.taskProgress}%</Text>
            </View>
          </View>
        )}

        {/* Distance markers for active paths */}
        {robot.path && robot.path.length > 1 && (
          <View style={styles.distanceMarker}>
            <View style={[styles.distanceBadge, { backgroundColor: robot.color }]}>
              <Text style={styles.distanceText}>500m</Text>
            </View>
          </View>
        )}

        {/* Battery warning if low */}
        {robot.battery < 20 && (
          <View style={styles.warningBadge}>
            <Ionicons name="battery-dead" size={16} color="#fff" />
          </View>
        )}

        {/* Charging indicator */}
        {robot.status === 'charging' && (
          <View style={[styles.chargingBadge, { backgroundColor: '#2196F3' }]}>
            <Ionicons name="flash" size={16} color="#fff" />
          </View>
        )}
      </Animated.View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  pulseRingSecondary: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  marker: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 4,
    borderColor: '#fff',
  },
  statusDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#fff',
  },
  labelContainer: {
    position: 'absolute',
    top: -70,
    alignItems: 'center',
  },
  label: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 140,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  labelText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  labelSubtext: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    marginTop: 2,
  },
  labelCoords: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  labelArrow: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -1,
  },
  progressContainer: {
    position: 'absolute',
    bottom: -32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  progressBackground: {
    width: 60,
    height: 6,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  progressBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#fff',
  },
  distanceMarker: {
    position: 'absolute',
    bottom: -46,
  },
  distanceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  distanceText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
  },
  warningBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F44336',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  chargingBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
});