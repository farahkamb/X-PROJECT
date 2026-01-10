import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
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

export default {
  getAllCars,
  getCarById,
  updateCarStatus,
  subscribeToAllCars,
  getAllTasks,
  getLatestSensorReading,
  getActiveAlerts
};
