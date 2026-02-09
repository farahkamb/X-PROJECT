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

export const getAllCars = async () => {
  try {
    const carsRef = collection(db, COLLECTIONS.CARS);
    const snapshot = await getDocs(carsRef);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting cars:', error);
    throw error;
  }
};

export const getCarById = async (carId) => {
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

export const updateCarStatus = async (carId, status) => {
  try {
    const carRef = doc(db, COLLECTIONS.CARS, carId);
    await updateDoc(carRef, { status, lastUpdated: serverTimestamp() });
  } catch (error) {
    console.error('Error updating car status:', error);
    throw error;
  }
};

export const subscribeToAllCars = (callback) => {
  const carsRef = collection(db, COLLECTIONS.CARS);
  return onSnapshot(carsRef, (snapshot) => {
    const cars = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(cars);
  });
};

export const getAllTasks = async () => {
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

export const getLatestSensorReading = async () => {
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

export const getActiveAlerts = async () => {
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

// Events Management
export const getAllEvents = async () => {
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

export const addEvent = async (eventData) => {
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

export const updateEvent = async (eventId, eventData) => {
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

export const deleteEvent = async (eventId) => {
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

// Tasks Management
export const getTasksByEvent = async (eventId) => {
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

export const addTask = async (taskData) => {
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

export const updateTask = async (taskId, taskData) => {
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

export const deleteTask = async (taskId) => {
  try {
    const taskRef = doc(db, COLLECTIONS.TASKS, taskId);
    await deleteDoc(taskRef);
  } catch (error) {
    console.error('Error deleting task:', error);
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
  deleteTask
};