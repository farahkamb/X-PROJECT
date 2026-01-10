import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase.js';

const MOCK_CARS = [
  {
    id: '8001',
    name: 'Pesticide Dispenser',
    type: 'pesticide',
    status: 'active',
    battery: 85,
    voltage: 24.8,
    latitude: 31.6295,
    longitude: -7.9811,
    currentZone: 'A-3',
    currentLoad: 21,
    maxCapacity: 50,
    capacityUnit: 'L',
    currentTask: 'Zone A Spraying',
    taskProgress: 65,
    lastActive: '2 min ago',
  },
  {
    id: '8002',
    name: 'Water Irrigation',
    type: 'water',
    status: 'idle',
    battery: 62,
    voltage: 23.1,
    latitude: 31.6305,
    longitude: -7.9801,
    currentZone: 'B-1',
    currentLoad: 18,
    maxCapacity: 25,
    capacityUnit: 'L',
    currentTask: 'Standby Mode',
    taskProgress: 0,
    lastActive: '5 min ago',
  },
  {
    id: '9003',
    name: 'Seed Planter',
    type: 'seeds',
    status: 'charging',
    battery: 28,
    voltage: 22.4,
    latitude: 31.6285,
    longitude: -7.9821,
    currentZone: 'C-2',
    currentLoad: 88,
    maxCapacity: 100,
    capacityUnit: '%',
    currentTask: 'Docking Station',
    taskProgress: 0,
    lastActive: '45 min ago',
  },
  {
    id: '4004',
    name: 'Sensor Hub',
    type: 'sensor',
    status: 'scanning',
    battery: 91,
    voltage: 25.2,
    latitude: 31.6275,
    longitude: -7.9791,
    currentZone: 'D-4',
    currentLoad: 4,
    maxCapacity: 4,
    capacityUnit: 'Active',
    currentTask: 'Data Collection',
    taskProgress: 100,
    lastActive: 'Active now',
  },
];

const MOCK_TASKS = [
  {
    carId: '8001',
    title: 'Pesticide Application - Zone A',
    description: 'Apply pesticide to crops in Zone A-3',
    status: 'active',
    progress: 65,
    zone: 'A-3',
    estimatedTime: 45,
    priority: 'high',
  },
  {
    carId: '8002',
    title: 'Morning Irrigation - Zone B',
    description: 'Water crops in Zone B-1',
    status: 'pending',
    progress: 0,
    zone: 'B-1',
    estimatedTime: 30,
    priority: 'medium',
  },
  {
    carId: '9003',
    title: 'Seed Planting - Zone C',
    description: 'Plant seeds in prepared Zone C-2',
    status: 'completed',
    progress: 100,
    zone: 'C-2',
    estimatedTime: 60,
    priority: 'high',
  },
  {
    carId: '4004',
    title: 'Environmental Monitoring',
    description: 'Collect sensor data across all zones',
    status: 'active',
    progress: 100,
    zone: 'All',
    estimatedTime: 0,
    priority: 'ongoing',
  },
];

const MOCK_SENSORS = [
  {
    soilMoisture: 45,
    temperature: 26.5,
    humidity: 62,
    phLevel: 6.8,
    needsWater: false,
    needsPesticide: false,
    needsSeeds: false,
  },
  {
    soilMoisture: 28,
    temperature: 28.2,
    humidity: 58,
    phLevel: 7.1,
    needsWater: true,
    needsPesticide: false,
    needsSeeds: false,
  },
];

const MOCK_ALERTS = [
  {
    type: 'warning',
    title: 'Low Battery',
    message: 'Seed Planter (Bot 9003) battery at 28%',
    carId: '9003',
    active: true,
    priority: 'medium',
  },
  {
    type: 'info',
    title: 'Task Completed',
    message: 'Pesticide Application in Zone A completed',
    carId: '8001',
    active: true,
    priority: 'low',
  },
  {
    type: 'danger',
    title: 'Water Needed',
    message: 'Soil moisture low in Zone B-1',
    carId: '8002',
    active: true,
    priority: 'high',
  },
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');

    console.log('📍 Seeding cars...');
    for (const car of MOCK_CARS) {
      await addDoc(collection(db, 'cars'), {
        ...car,
        createdAt: serverTimestamp(),
        lastUpdated: serverTimestamp(),
      });
      console.log(`  ✓ Added ${car.name} (${car.id})`);
    }

    console.log('\n📋 Seeding tasks...');
    for (const task of MOCK_TASKS) {
      await addDoc(collection(db, 'tasks'), {
        ...task,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log(`  ✓ Added task: ${task.title}`);
    }

    console.log('\n🌡️ Seeding sensor readings...');
    for (const sensor of MOCK_SENSORS) {
      await addDoc(collection(db, 'sensor_readings'), {
        ...sensor,
        timestamp: serverTimestamp(),
      });
      console.log(`  ✓ Added sensor reading`);
    }

    console.log('\n🔔 Seeding alerts...');
    for (const alert of MOCK_ALERTS) {
      await addDoc(collection(db, 'alerts'), {
        ...alert,
        createdAt: serverTimestamp(),
      });
      console.log(`  ✓ Added alert: ${alert.title}`);
    }

    console.log('\n✅ Database seeding completed successfully!\n');
    console.log('Collections created:');
    console.log(`  - cars: ${MOCK_CARS.length} documents`);
    console.log(`  - tasks: ${MOCK_TASKS.length} documents`);
    console.log(`  - sensor_readings: ${MOCK_SENSORS.length} documents`);
    console.log(`  - alerts: ${MOCK_ALERTS.length} documents`);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
}

seedDatabase();
