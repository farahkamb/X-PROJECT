import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import Colors from '../constants/Colors';
import { STATUS_CONFIG, CARS_CONFIG } from '../constants/Config';

export default function CarCard({ car, onPress }) {
  const carConfig = CARS_CONFIG[car.type];
  const statusConfig = STATUS_CONFIG[car.status];
  
  const getTimeRemaining = (battery) => {
    if (car.status === 'charging') {
      const minutesToFull = Math.round((100 - battery) * 0.45);
      return `${minutesToFull} min to full`;
    }
    const hoursRemaining = Math.floor(battery / 5);
    const minutesRemaining = Math.round((battery % 5) * 12);
    return `Runtime: ${hoursRemaining}h ${minutesRemaining}m`;
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <View style={[styles.iconCircle, { backgroundColor: carConfig.color + '20' }]}>
            <Ionicons name={carConfig.icon} size={20} color={carConfig.color} />
          </View>
          <View style={styles.carInfo}>
            <Text style={styles.carName}>{carConfig.name}</Text>
            <Text style={styles.carId}>Bot {car.id}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusConfig.bgColor }]}>
          <Text style={[styles.statusText, { color: statusConfig.color }]}>
            {statusConfig.label}
          </Text>
        </View>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.progressSection}>
          <AnimatedCircularProgress
            size={80}
            width={8}
            fill={car.battery}
            tintColor={car.battery > 50 ? Colors.success : car.battery > 20 ? Colors.warning : Colors.danger}
            backgroundColor={Colors.lightGray}
            rotation={0}
          >
            {() => (
              <View style={styles.progressContent}>
                <Text style={styles.batteryPercent}>{car.battery}%</Text>
              </View>
            )}
          </AnimatedCircularProgress>
          <View style={styles.batteryInfo}>
            <Text style={styles.batteryLabel}>
              {car.status === 'charging' ? 'Charging...' : 'Battery'}
            </Text>
            <Text style={styles.batteryTime}>{getTimeRemaining(car.battery)}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <Ionicons name="location" size={16} color={Colors.textSecondary} />
            <Text style={styles.infoLabel}>Zone</Text>
            <Text style={styles.infoValue}>{car.currentZone || 'A-3'}</Text>
          </View>
          
          {car.type !== 'sensor' && (
            <View style={styles.infoRow}>
              <Ionicons 
                name={car.type === 'pesticide' ? 'water' : car.type === 'water' ? 'water-outline' : 'leaf'} 
                size={16} 
                color={Colors.textSecondary} 
              />
              <Text style={styles.infoLabel}>
                {car.type === 'pesticide' ? 'Tank' : car.type === 'water' ? 'Water' : 'Hopper'}
              </Text>
              <Text style={styles.infoValue}>
                {car.currentLoad || 21}L / {carConfig.maxCapacity}{carConfig.capacityUnit}
              </Text>
            </View>
          )}

          {car.type === 'sensor' && (
            <View style={styles.infoRow}>
              <Ionicons name="analytics" size={16} color={Colors.textSecondary} />
              <Text style={styles.infoLabel}>Sensors</Text>
              <Text style={styles.infoValue}>4/4 Active</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.currentTask}>
          <Text style={styles.currentTaskLabel}>Current Task:</Text>
          <Text style={styles.currentTaskValue} numberOfLines={1}>
            {car.currentTask || (car.status === 'charging' ? 'Standby Mode' : 'Zone A Spraying')}
          </Text>
        </View>

        {car.status === 'active' && (
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${car.taskProgress || 65}%` }]} />
            <Text style={styles.progressText}>{car.taskProgress || 65}%</Text>
          </View>
        )}

        {car.status === 'idle' && (
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>START</Text>
            <Ionicons name="play-circle" size={18} color={Colors.white} />
          </TouchableOpacity>
        )}

        {car.status === 'charging' && (
          <Text style={styles.lastActiveText}>
            Last active: {car.lastActive || '2 min ago'}
          </Text>
        )}
      </View>

      <TouchableOpacity 
        style={[styles.controlButton, { backgroundColor: carConfig.color }]}
        onPress={onPress}
      >
        <Text style={styles.controlButtonText}>CONTROL</Text>
        <Ionicons name="chevron-forward" size={14} color={Colors.white} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  carInfo: {
    flex: 1,
  },
  carName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  carId: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  progressContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  batteryPercent: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  batteryInfo: {
    marginLeft: 12,
  },
  batteryLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  batteryTime: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  divider: {
    width: 1,
    height: 60,
    backgroundColor: Colors.border,
    marginHorizontal: 16,
  },
  infoSection: {
    flex: 1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 6,
    flex: 1,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 12,
  },
  currentTask: {
    marginBottom: 8,
  },
  currentTaskLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  currentTaskValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  progressBar: {
    height: 24,
    backgroundColor: Colors.lightGray,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
  },
  progressFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 12,
  },
  progressText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    textAlign: 'center',
    zIndex: 1,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  actionButtonText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: 'bold',
  },
  lastActiveText: {
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  controlButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  controlButtonText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
});
