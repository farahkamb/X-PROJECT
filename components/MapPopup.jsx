import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function MapPopup({ robot, onClose }) {
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 50,
      friction: 8,
    }).start();
  }, []);

  const handleClose = () => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => onClose());
  };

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
      case 'active': return '#4CAF50';
      case 'idle': return '#FFC107';
      case 'charging': return '#2196F3';
      case 'error': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [
            {
              translateY: slideAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [400, 0],
              }),
            },
          ],
          opacity: slideAnim,
        },
      ]}
    >
      <View style={styles.popup}>
        {/* Close Button */}
        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Ionicons name="close" size={24} color="#666" />
        </TouchableOpacity>

        {/* Header with Robot Icon and Name */}
        <View style={styles.header}>
          <View style={[styles.robotIcon, { backgroundColor: robot.color }]}>
            <Ionicons name={getIconName()} size={32} color="#fff" />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.robotName}>{robot.name}</Text>
            <Text style={styles.robotId}>Bot {robot.botId}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
            <Text style={styles.statusText}>{robot.status.toUpperCase()}</Text>
          </View>
        </View>

        {/* Battery and Current Task */}
        <View style={styles.infoSection}>
          <View style={styles.batteryContainer}>
            <Text style={styles.batteryLabel}>Battery</Text>
            <View style={styles.batteryBar}>
              <LinearGradient
                colors={robot.battery > 50 ? ['#4CAF50', '#8BC34A'] : robot.battery > 20 ? ['#FFC107', '#FFB300'] : ['#F44336', '#E53935']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.batteryFill, { width: `${robot.battery}%` }]}
              />
            </View>
            <Text style={styles.batteryPercent}>{robot.battery}%</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.taskSection}>
            <Text style={styles.taskLabel}>Current Task</Text>
            <Text style={styles.taskText}>{robot.currentTask}</Text>
            {robot.taskProgress > 0 && (
              <View style={styles.progressRow}>
                <View style={styles.progressBarContainer}>
                  <View style={[styles.progressBarFill, { width: `${robot.taskProgress}%`, backgroundColor: robot.color }]} />
                </View>
                <Text style={styles.progressPercent}>{robot.taskProgress}%</Text>
              </View>
            )}
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="navigate" size={20} color={robot.color} />
            <Text style={styles.statLabel}>Distance</Text>
            <Text style={styles.statValue}>{robot.distance} km</Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="speedometer" size={20} color={robot.color} />
            <Text style={styles.statLabel}>Speed</Text>
            <Text style={styles.statValue}>{robot.speed} km/h</Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="time" size={20} color={robot.color} />
            <Text style={styles.statLabel}>Active</Text>
            <Text style={styles.statValue}>{robot.activeTime}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={[styles.primaryButton, { backgroundColor: robot.color }]}>
            <Text style={styles.primaryButtonText}>VIEW DETAILS</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={[styles.secondaryButtonText, { color: robot.color }]}>CONTROL</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 80,
    left: 16,
    right: 16,
    zIndex: 100,
  },
  popup: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  robotIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  robotName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  robotId: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  infoSection: {
    marginBottom: 20,
  },
  batteryContainer: {
    marginBottom: 16,
  },
  batteryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
  },
  batteryBar: {
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 6,
  },
  batteryFill: {
    height: '100%',
    borderRadius: 4,
  },
  batteryPercent: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 16,
  },
  taskSection: {
    // Task section styles
  },
  taskLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    marginBottom: 6,
  },
  taskText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    lineHeight: 20,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 10,
  },
  progressBarContainer: {
    flex: 1,
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333',
    minWidth: 35,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 6,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
  },
  secondaryButtonText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});