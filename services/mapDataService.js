// =====================================================
// SERVICE LOCAL POUR LES DONNÉES DE LA CARTE MAP
// Ne nécessite PAS de connexion Firestore
// =====================================================

// Données des robots agricoles
export const MOCK_ROBOTS_DATA = [
  {
    id: 1,
    name: 'Pesticide Bot',
    botId: '#001',
    type: 'pesticide',
    status: 'active',
    position: { latitude: 31.6310, longitude: -7.9805 },
    battery: 85,
    currentTask: 'Pesticide Application - Zone A, Section 12',
    taskProgress: 65,
    distance: 2.3,
    speed: 4.5,
    activeTime: '1h 23m',
    color: '#9C27B0',
    icon: 'water-outline',
    zone: 'A',
  },
  {
    id: 2,
    name: 'Water Bot',
    botId: '#002',
    type: 'water',
    status: 'idle',
    position: { latitude: 31.6285, longitude: -7.9820 },
    battery: 92,
    currentTask: 'Standby',
    taskProgress: 0,
    distance: 0,
    speed: 0,
    activeTime: '0m',
    color: '#2196F3',
    icon: 'water',
    zone: 'B',
  },
  {
    id: 3,
    name: 'Seed Planter',
    botId: '#003',
    type: 'seeds',
    status: 'charging',
    position: { latitude: 31.6300, longitude: -7.9815 },
    battery: 45,
    currentTask: 'Charging at Base Station',
    taskProgress: 45,
    distance: 0,
    speed: 0,
    activeTime: '0m',
    color: '#795548',
    icon: 'leaf',
    zone: 'D',
  },
  {
    id: 4,
    name: 'Sensor Hub',
    botId: '#004',
    type: 'sensors',
    status: 'active',
    position: { latitude: 31.6295, longitude: -7.9825 },
    battery: 78,
    currentTask: 'Environmental Monitoring',
    taskProgress: 100,
    distance: 1.8,
    speed: 3.2,
    activeTime: '45m',
    color: '#FF9800',
    icon: 'pulse',
    zone: 'C',
  },
];

// Zones géographiques pour la carte
export const MOCK_ZONES_DATA = [
  {
    id: 'A',
    name: 'Zone A',
    area: '3.2 ha',
    color: 'rgba(156, 39, 176, 0.15)',
    strokeColor: '#9C27B0',
    coordinates: [
      { latitude: 31.6320, longitude: -7.9815 },
      { latitude: 31.6320, longitude: -7.9795 },
      { latitude: 31.6300, longitude: -7.9795 },
      { latitude: 31.6300, longitude: -7.9815 },
    ],
  },
  {
    id: 'B',
    name: 'Zone B',
    area: '2.8 ha',
    color: 'rgba(33, 150, 243, 0.15)',
    strokeColor: '#2196F3',
    coordinates: [
      { latitude: 31.6300, longitude: -7.9830 },
      { latitude: 31.6300, longitude: -7.9815 },
      { latitude: 31.6280, longitude: -7.9815 },
      { latitude: 31.6280, longitude: -7.9830 },
    ],
  },
  {
    id: 'C',
    name: 'Zone C',
    area: '4.1 ha',
    color: 'rgba(255, 152, 0, 0.15)',
    strokeColor: '#FF9800',
    coordinates: [
      { latitude: 31.6300, longitude: -7.9835 },
      { latitude: 31.6300, longitude: -7.9820 },
      { latitude: 31.6280, longitude: -7.9820 },
      { latitude: 31.6280, longitude: -7.9835 },
    ],
  },
  {
    id: 'D',
    name: 'Zone D',
    area: '5.5 ha',
    color: 'rgba(121, 85, 72, 0.15)',
    strokeColor: '#795548',
    coordinates: [
      { latitude: 31.6320, longitude: -7.9820 },
      { latitude: 31.6320, longitude: -7.9800 },
      { latitude: 31.6300, longitude: -7.9800 },
      { latitude: 31.6300, longitude: -7.9820 },
    ],
  },
];

// Station de base
export const BASE_STATION_DATA = {
  position: { latitude: 31.6295, longitude: -7.9818 },
  name: 'Base Station',
};

// =====================================================
// FONCTIONS POUR MANIPULER LES DONNÉES LOCALEMENT
// =====================================================

/**
 * Récupère tous les robots
 * @returns {Array} Liste des robots
 */
export const getAllRobots = () => {
  return MOCK_ROBOTS_DATA;
};

/**
 * Récupère un robot par son ID
 * @param {number} robotId - ID du robot
 * @returns {Object|null} Robot trouvé ou null
 */
export const getRobotById = (robotId) => {
  return MOCK_ROBOTS_DATA.find(robot => robot.id === robotId) || null;
};

/**
 * Récupère toutes les zones
 * @returns {Array} Liste des zones
 */
export const getAllZones = () => {
  return MOCK_ZONES_DATA;
};

/**
 * Récupère une zone par son ID
 * @param {string} zoneId - ID de la zone
 * @returns {Object|null} Zone trouvée ou null
 */
export const getZoneById = (zoneId) => {
  return MOCK_ZONES_DATA.find(zone => zone.id === zoneId) || null;
};

/**
 * Récupère la station de base
 * @returns {Object} Station de base
 */
export const getBaseStation = () => {
  return BASE_STATION_DATA;
};

/**
 * Récupère les robots actifs
 * @returns {Array} Liste des robots actifs
 */
export const getActiveRobots = () => {
  return MOCK_ROBOTS_DATA.filter(robot => robot.status === 'active');
};

/**
 * Récupère les robots en charge
 * @returns {Array} Liste des robots en charge
 */
export const getChargingRobots = () => {
  return MOCK_ROBOTS_DATA.filter(robot => robot.status === 'charging');
};

/**
 * Récupère les robots inactifs
 * @returns {Array} Liste des robots inactifs
 */
export const getIdleRobots = () => {
  return MOCK_ROBOTS_DATA.filter(robot => robot.status === 'idle');
};

/**
 * Met à jour la position d'un robot (simulation)
 * Note: Cette fonction ne persiste pas les données, elle est pour la démo
 * @param {number} robotId - ID du robot
 * @param {Object} position - Nouvelle position {latitude, longitude}
 */
export const updateRobotPosition = (robotId, position) => {
  const robotIndex = MOCK_ROBOTS_DATA.findIndex(robot => robot.id === robotId);
  if (robotIndex !== -1) {
    MOCK_ROBOTS_DATA[robotIndex].position = position;
  }
};

/**
 * Met à jour le statut d'un robot (simulation)
 * Note: Cette fonction ne persiste pas les données, elle est pour la démo
 * @param {number} robotId - ID du robot
 * @param {string} status - Nouveau statut ('active', 'idle', 'charging')
 */
export const updateRobotStatus = (robotId, status) => {
  const robotIndex = MOCK_ROBOTS_DATA.findIndex(robot => robot.id === robotId);
  if (robotIndex !== -1) {
    MOCK_ROBOTS_DATA[robotIndex].status = status;
  }
};

export default {
  getAllRobots,
  getRobotById,
  getAllZones,
  getZoneById,
  getBaseStation,
  getActiveRobots,
  getChargingRobots,
  getIdleRobots,
  updateRobotPosition,
  updateRobotStatus,
  MOCK_ROBOTS_DATA,
  MOCK_ZONES_DATA,
  BASE_STATION_DATA,
};