import { Colors } from './Colors';

export const CAR_TYPES = {
  PESTICIDE: 'pesticide',
  WATER: 'water',
  SEEDS: 'seeds',
  SENSOR: 'sensor'
};

export const CAR_STATUS = {
  ACTIVE: 'active',
  IDLE: 'idle',
  CHARGING: 'charging',
  ERROR: 'error',
  SCANNING: 'scanning'
};

export const CARS_CONFIG = {
  pesticide: {
    id: '8001',
    name: 'Pesticide Dispenser',
    type: 'pesticide',
    icon: 'water',
    color: Colors.pesticide,
    capacityUnit: 'L',
    maxCapacity: 50,
    description: 'Autonomous pesticide application vehicle'
  },
  water: {
    id: '8002',
    name: 'Water Irrigation',
    type: 'water',
    icon: 'water-outline',
    color: Colors.water,
    capacityUnit: 'L',
    maxCapacity: 25,
    description: 'Autonomous crop watering system'
  },
  seeds: {
    id: '9003',
    name: 'Seed Planter',
    type: 'seeds',
    icon: 'leaf',
    color: Colors.seeds,
    capacityUnit: '%',
    maxCapacity: 100,
    description: 'Autonomous seed distribution robot'
  },
  sensor: {
    id: '4004',
    name: 'Sensor Hub',
    type: 'sensor',
    icon: 'radio',
    color: Colors.sensor,
    capacityUnit: 'Active',
    maxCapacity: 4,
    description: 'Mobile detection unit with environmental sensors'
  }
};

export const STATUS_CONFIG = {
  active: { label: 'ACTIVE', color: Colors.active, bgColor: '#E8F5E9' },
  idle: { label: 'IDLE', color: Colors.idle, bgColor: '#FFF8E1' },
  charging: { label: 'CHARGING', color: Colors.charging, bgColor: '#E3F2FD' },
  error: { label: 'ERROR', color: Colors.danger, bgColor: '#FFEBEE' },
  scanning: { label: 'SCANNING', color: Colors.scanning, bgColor: '#FFF3E0' }
};

export const ZONES = [
  { id: 'A-3', name: 'Zone A-3', coordinates: { latitude: 31.6295, longitude: -7.9811 } },
  { id: 'B-1', name: 'Zone B-1', coordinates: { latitude: 31.6305, longitude: -7.9801 } },
  { id: 'C-2', name: 'Zone C-2', coordinates: { latitude: 31.6285, longitude: -7.9821 } },
  { id: 'D-4', name: 'Zone D-4', coordinates: { latitude: 31.6275, longitude: -7.9791 } }
];

export const SENSOR_THRESHOLDS = {
  soilMoisture: { min: 30, max: 70, unit: '%' },
  temperature: { min: 20, max: 30, unit: '°C' },
  humidity: { min: 40, max: 80, unit: '%' },
  phLevel: { min: 6.0, max: 7.5, unit: 'pH' }
};

export default { CAR_TYPES, CAR_STATUS, CARS_CONFIG, STATUS_CONFIG, ZONES, SENSOR_THRESHOLDS };
