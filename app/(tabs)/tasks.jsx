import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { 
  getAllEvents, 
  getTasksByEvent, 
  deleteEvent,
  deleteTask,
  updateTask
} from '../../services/firebase';
import Colors from '../../constants/Colors';
import EventCard from '../../components/EventCard';
import TaskItem from '../../components/TaskItem';
import AddTaskModal from '../../components/AddTaskModal';
import AddEventModal from '../../components/AddEventModal';

export default function TasksScreen() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    if (selectedEvent) {
      loadTasks(selectedEvent.id);
    }
  }, [selectedEvent]);

  const loadEvents = async () => {
    try {
      const eventsData = await getAllEvents();
      setEvents(eventsData);
    } catch (error) {
      console.error('Error loading events:', error);
      Alert.alert('Erreur', 'Impossible de charger les événements');
    }
  };

  const loadTasks = async (eventId) => {
    try {
      const tasksData = await getTasksByEvent(eventId);
      setTasks(tasksData);
    } catch (error) {
      console.error('Error loading tasks:', error);
      Alert.alert('Erreur', 'Impossible de charger les tâches');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
    if (selectedEvent) {
      await loadTasks(selectedEvent.id);
    }
    setRefreshing(false);
  };

  const handleAddEvent = () => {
    setEditingEvent(null);
    setShowEventModal(true);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setShowEventModal(true);
  };

  const handleDeleteEvent = (eventId) => {
    Alert.alert(
      'Supprimer l\'événement',
      'Êtes-vous sûr de vouloir supprimer cet événement et toutes ses tâches ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteEvent(eventId);
              if (selectedEvent?.id === eventId) {
                setSelectedEvent(null);
                setTasks([]);
              }
              await loadEvents();
              Alert.alert('Succès', 'Événement supprimé');
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer l\'événement');
            }
          }
        }
      ]
    );
  };

  const handleAddTask = () => {
    if (!selectedEvent) {
      Alert.alert('Attention', 'Veuillez sélectionner un événement d\'abord');
      return;
    }
    setEditingTask(null);
    setShowTaskModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  const handleDeleteTask = (taskId) => {
    Alert.alert(
      'Supprimer la tâche',
      'Êtes-vous sûr de vouloir supprimer cette tâche ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(taskId);
              await loadTasks(selectedEvent.id);
              Alert.alert('Succès', 'Tâche supprimée');
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer la tâche');
            }
          }
        }
      ]
    );
  };

  const handleToggleTaskComplete = async (task) => {
    try {
      await updateTask(task.id, { completed: !task.completed });
      await loadTasks(selectedEvent.id);
      await loadEvents(); // Recharger pour mettre à jour les compteurs
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de mettre à jour la tâche');
    }
  };

  const handleBackToEvents = () => {
    setSelectedEvent(null);
    setTasks([]);
  };

  const completedTasks = tasks.filter(t => t.completed).length;
  const progressPercentage = tasks.length > 0 
    ? Math.round((completedTasks / tasks.length) * 100) 
    : 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header avec gradient VERT */}
      <LinearGradient
        colors={[Colors.headerGradientStart, Colors.headerGradientEnd]}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          {selectedEvent ? (
            <TouchableOpacity 
              style={styles.backButton}
              onPress={handleBackToEvents}
            >
              <Ionicons name="arrow-back" size={24} color={Colors.white} />
            </TouchableOpacity>
          ) : (
            <View style={styles.backButton} />
          )}
          
          <Text style={styles.headerTitle}>
            {selectedEvent ? selectedEvent.title : 'Événements'}
          </Text>
          
          <TouchableOpacity 
            style={styles.addButton}
            onPress={selectedEvent ? handleAddTask : handleAddEvent}
          >
            <Ionicons name="add-circle" size={32} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {selectedEvent && (
          <View style={styles.statsWidget}>
            <View style={styles.statItem}>
              <Ionicons name="clipboard" size={20} color={Colors.white} />
              <Text style={styles.statText}>{tasks.length} tâche{tasks.length !== 1 ? 's' : ''}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="checkmark-circle" size={20} color={Colors.white} />
              <Text style={styles.statText}>{completedTasks} terminée{completedTasks !== 1 ? 's' : ''}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="pie-chart" size={20} color={Colors.white} />
              <Text style={styles.statText}>{progressPercentage}%</Text>
            </View>
          </View>
        )}
      </LinearGradient>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
      >
        {!selectedEvent ? (
          // Liste des événements
          <View style={styles.eventsContainer}>
            {events.length === 0 ? (
              <View style={styles.emptyState}>
                <View style={styles.emptyIconContainer}>
                  <Ionicons name="calendar-outline" size={64} color={Colors.primary} />
                </View>
                <Text style={styles.emptyStateText}>Aucun événement</Text>
                <Text style={styles.emptyStateSubtext}>
                  Créez votre premier événement pour organiser vos tâches agricoles
                </Text>
                <TouchableOpacity 
                  style={styles.emptyStateButton}
                  onPress={handleAddEvent}
                >
                  <Ionicons name="add-circle" size={20} color={Colors.white} />
                  <Text style={styles.emptyStateButtonText}>Créer un événement</Text>
                </TouchableOpacity>
              </View>
            ) : (
              events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onPress={() => setSelectedEvent(event)}
                  onEdit={() => handleEditEvent(event)}
                  onDelete={() => handleDeleteEvent(event.id)}
                />
              ))
            )}
          </View>
        ) : (
          // Liste des tâches pour l'événement sélectionné
          <View style={styles.tasksContainer}>
            {tasks.length === 0 ? (
              <View style={styles.emptyState}>
                <View style={styles.emptyIconContainer}>
                  <Ionicons name="list-outline" size={64} color={Colors.primary} />
                </View>
                <Text style={styles.emptyStateText}>Aucune tâche</Text>
                <Text style={styles.emptyStateSubtext}>
                  Ajoutez des tâches à cet événement pour mieux organiser votre travail
                </Text>
                <TouchableOpacity 
                  style={styles.emptyStateButton}
                  onPress={handleAddTask}
                >
                  <Ionicons name="add-circle" size={20} color={Colors.white} />
                  <Text style={styles.emptyStateButtonText}>Ajouter une tâche</Text>
                </TouchableOpacity>
              </View>
            ) : (
              tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={() => handleToggleTaskComplete(task)}
                  onEdit={() => handleEditTask(task)}
                  onDelete={() => handleDeleteTask(task.id)}
                />
              ))
            )}
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Modals */}
      <AddEventModal
        visible={showEventModal}
        event={editingEvent}
        onClose={() => {
          setShowEventModal(false);
          setEditingEvent(null);
        }}
        onRefresh={loadEvents}
      />

      <AddTaskModal
        visible={showTaskModal}
        task={editingTask}
        eventId={selectedEvent?.id}
        onClose={() => {
          setShowTaskModal(false);
          setEditingTask(null);
        }}
        onRefresh={() => {
          if (selectedEvent) {
            loadTasks(selectedEvent.id);
            loadEvents(); // Mettre à jour les compteurs
          }
        }}
      />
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
    marginBottom: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    flex: 1,
    textAlign: 'center',
  },
  addButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  statsWidget: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statDivider: {
    width: 1,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  statText: {
    fontSize: 13,
    color: Colors.white,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  eventsContainer: {
    padding: 15,
  },
  tasksContainer: {
    padding: 15,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 30,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },
  emptyStateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
    elevation: 2,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  emptyStateButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});