import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const FleetOverview = ({ robots }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return '#4CAF50';
      case 'idle':
        return '#FFB300';
      case 'charging':
        return '#2196F3';
      default:
        return '#999';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'idle':
        return 'Idle';
      case 'charging':
        return 'Charging';
      default:
        return 'Unknown';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return 'pulse';
      case 'idle':
        return 'pause-circle';
      case 'charging':
        return 'flash';
      default:
        return 'help-circle';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Fleet Overview</Text>
      </View>

      {/* Robots Grid */}
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.grid}>
          {robots.map((robot) => (
            <View key={robot.id} style={styles.robotCard}>
              {/* Icône du robot - CARRÉ PLUS PETIT */}
              <View style={[styles.robotIcon, { backgroundColor: robot.color }]}>
                <Ionicons name={robot.icon} size={18} color="#fff" />
              </View>

              {/* Info du robot */}
              <View style={styles.robotInfo}>
                <Text style={styles.robotName} numberOfLines={1}>
                  {robot.name}
                </Text>
                
                {/* Status avec icône */}
                <View style={styles.statusContainer}>
                  <Ionicons 
                    name={getStatusIcon(robot.status)} 
                    size={10} 
                    color={getStatusColor(robot.status)} 
                  />
                  <Text style={[styles.statusText, { color: getStatusColor(robot.status) }]}>
                    {getStatusText(robot.status)}
                  </Text>
                </View>

                {/* Tâche actuelle */}
                <Text style={styles.taskText} numberOfLines={1}>
                  {robot.currentTask}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  robotCard: {
    width: '48%',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  robotIcon: {
    // CARRÉ PLUS PETIT : 32x32 au lieu de 48x48
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  robotInfo: {
    flex: 1,
    gap: 4,
  },
  robotName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  taskText: {
    fontSize: 9,
    color: '#666',
    fontWeight: '500',
  },
});

export default FleetOverview;