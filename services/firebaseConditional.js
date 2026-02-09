/**
 * =====================================================
 * WRAPPER FIRESTORE CONDITIONNEL
 * =====================================================
 * Ce fichier permet de désactiver sélectivement Firestore
 * pour certaines pages (comme Map) tout en le gardant actif
 * pour les autres pages (index, tasks, more)
 */

import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query, 
  where,
  orderBy,
  onSnapshot,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';

const COLLECTIONS = {
  CARS: 'cars',
  TASKS: 'tasks',
  EVENTS: 'events',
  SENSORS: 'sensor_readings',
  ALERTS: 'alerts'
};

// =====================================================
// CONFIGURATION POUR DÉSACTIVER FIRESTORE SUR CERTAINES PAGES
// =====================================================
// Mettre à true pour désactiver Firestore sur la page Map
const DISABLE_FIRESTORE_FOR_MAP = true;

/**
 * Vérifie si Firestore est activé pour la page courante
 * @param {string} pageContext - Le contexte de la page ('map', 'index', 'tasks', etc.)
 * @returns {boolean}
 */
const isFirestoreEnabled = (pageContext = 'default') => {
  if (pageContext === 'map' && DISABLE_FIRESTORE_FOR_MAP) {
    return false;
  }
  return true;
};

/**
 * Wrapper pour retourner des données vides si Firestore est désactivé
 */
const createConditionalFunction = (firestoreFunction, pageContext) => {
  return async (...args) => {
    if (!isFirestoreEnabled(pageContext)) {
      console.log(`[Firestore] Désactivé pour le contexte: ${pageContext}`);
      return null; // ou [] selon la fonction
    }
    return await firestoreFunction(...args);
  };
};

// =====================================================
// FONCTIONS CARS (VÉHICULES/ROBOTS)
// =====================================================

export const getAllCars = async (pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] getAllCars désactivé pour:', pageContext);
    return [];
  }
  
  try {
    const carsRef = collection(db, COLLECTIONS.CARS);
    const snapshot = await getDocs(carsRef);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting cars:', error);
    throw error;
  }
};

export const getCarById = async (carId, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] getCarById désactivé pour:', pageContext);
    return null;
  }
  
  try {
    const carRef = doc(db, COLLECTIONS.CARS, carId);
    const snapshot = await getDoc(carRef);
    if (snapshot.exists()) {
      return { id: snapshot.id, ...snapshot.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting car:', error);
    throw error;
  }
};

export const updateCarStatus = async (carId, status, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] updateCarStatus désactivé pour:', pageContext);
    return;
  }
  
  try {
    const carRef = doc(db, COLLECTIONS.CARS, carId);
    await updateDoc(carRef, { status, lastUpdated: serverTimestamp() });
  } catch (error) {
    console.error('Error updating car status:', error);
    throw error;
  }
};

export const subscribeToAllCars = (callback, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] subscribeToAllCars désactivé pour:', pageContext);
    // Retourner une fonction de désabonnement vide
    return () => {};
  }
  
  const carsRef = collection(db, COLLECTIONS.CARS);
  return onSnapshot(carsRef, (snapshot) => {
    const cars = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(cars);
  }, (error) => {
    console.error('Error in subscribeToAllCars:', error);
  });
};

// =====================================================
// FONCTIONS TASKS (TÂCHES)
// =====================================================

export const getAllTasks = async (pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] getAllTasks désactivé pour:', pageContext);
    return [];
  }
  
  try {
    const tasksRef = collection(db, COLLECTIONS.TASKS);
    const q = query(tasksRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting tasks:', error);
    throw error;
  }
};

export const getTasksByEvent = async (eventId, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] getTasksByEvent désactivé pour:', pageContext);
    return [];
  }
  
  try {
    const tasksRef = collection(db, COLLECTIONS.TASKS);
    const q = query(tasksRef, where('eventId', '==', eventId), orderBy('createdAt', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting tasks:', error);
    throw error;
  }
};

export const addTask = async (taskData, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] addTask désactivé pour:', pageContext);
    return null;
  }
  
  try {
    const tasksRef = collection(db, COLLECTIONS.TASKS);
    const docRef = await addDoc(tasksRef, {
      ...taskData,
      completed: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding task:', error);
    throw error;
  }
};

export const updateTask = async (taskId, taskData, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] updateTask désactivé pour:', pageContext);
    return;
  }
  
  try {
    const taskRef = doc(db, COLLECTIONS.TASKS, taskId);
    await updateDoc(taskRef, {
      ...taskData,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
};

export const deleteTask = async (taskId, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] deleteTask désactivé pour:', pageContext);
    return;
  }
  
  try {
    const taskRef = doc(db, COLLECTIONS.TASKS, taskId);
    await deleteDoc(taskRef);
  } catch (error) {
    console.error('Error deleting task:', error);
    throw error;
  }
};

// =====================================================
// FONCTIONS SENSORS (CAPTEURS)
// =====================================================

export const getLatestSensorReading = async (pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] getLatestSensorReading désactivé pour:', pageContext);
    return null;
  }
  
  try {
    const sensorsRef = collection(db, COLLECTIONS.SENSORS);
    const q = query(sensorsRef, orderBy('timestamp', 'desc'));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting latest sensor reading:', error);
    throw error;
  }
};

// =====================================================
// FONCTIONS ALERTS (ALERTES)
// =====================================================

export const getActiveAlerts = async (pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] getActiveAlerts désactivé pour:', pageContext);
    return [];
  }
  
  try {
    const alertsRef = collection(db, COLLECTIONS.ALERTS);
    const q = query(alertsRef, where('active', '==', true), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting alerts:', error);
    throw error;
  }
};

// =====================================================
// FONCTIONS EVENTS (ÉVÉNEMENTS)
// =====================================================

export const getAllEvents = async (pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] getAllEvents désactivé pour:', pageContext);
    return [];
  }
  
  try {
    const eventsRef = collection(db, COLLECTIONS.EVENTS);
    const q = query(eventsRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    const events = [];
    for (const eventDoc of snapshot.docs) {
      const eventData = { id: eventDoc.id, ...eventDoc.data() };
      
      // Count tasks for this event
      const tasksRef = collection(db, COLLECTIONS.TASKS);
      const tasksQuery = query(tasksRef, where('eventId', '==', eventDoc.id));
      const tasksSnapshot = await getDocs(tasksQuery);
      
      const tasks = tasksSnapshot.docs.map(doc => doc.data());
      eventData.taskCount = tasks.length;
      eventData.completedCount = tasks.filter(t => t.completed).length;
      
      events.push(eventData);
    }
    
    return events;
  } catch (error) {
    console.error('Error getting events:', error);
    throw error;
  }
};

export const addEvent = async (eventData, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] addEvent désactivé pour:', pageContext);
    return null;
  }
  
  try {
    const eventsRef = collection(db, COLLECTIONS.EVENTS);
    const docRef = await addDoc(eventsRef, {
      ...eventData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding event:', error);
    throw error;
  }
};

export const updateEvent = async (eventId, eventData, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] updateEvent désactivé pour:', pageContext);
    return;
  }
  
  try {
    const eventRef = doc(db, COLLECTIONS.EVENTS, eventId);
    await updateDoc(eventRef, {
      ...eventData,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating event:', error);
    throw error;
  }
};

export const deleteEvent = async (eventId, pageContext = 'default') => {
  if (!isFirestoreEnabled(pageContext)) {
    console.log('[Firestore] deleteEvent désactivé pour:', pageContext);
    return;
  }
  
  try {
    // Delete all tasks for this event first
    const tasksRef = collection(db, COLLECTIONS.TASKS);
    const q = query(tasksRef, where('eventId', '==', eventId));
    const snapshot = await getDocs(q);
    
    const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
    await Promise.all(deletePromises);
    
    // Then delete the event
    const eventRef = doc(db, COLLECTIONS.EVENTS, eventId);
    await deleteDoc(eventRef);
  } catch (error) {
    console.error('Error deleting event:', error);
    throw error;
  }
};

export default {
  getAllCars,
  getCarById,
  updateCarStatus,
  subscribeToAllCars,
  getAllTasks,
  getLatestSensorReading,
  getActiveAlerts,
  getAllEvents,
  addEvent,
  updateEvent,
  deleteEvent,
  getTasksByEvent,
  addTask,
  updateTask,
  deleteTask,
  isFirestoreEnabled,
};