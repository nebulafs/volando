export interface SimValues {
  CAMERA_STATE?: number;
  BRAKE_PARKING_POSITION?: boolean;
  PLANE_TOUCHDOWN_LATITUDE?: number;
  PLANE_TOUCHDOWN_LONGITUDE?: number;
  CRASH_FLAG?: number; // 0 means not crash
  PLANE_TOUCHDOWN_NORMAL_VELOCITY?: number; //ft/sec
  FUEL_TANK_LEFT_MAIN_CAPACITY?: number;
  FUEL_TANK_LEFT_MAIN_QUANTITY?: number;
  FUEL_TANK_RIGHT_MAIN_CAPACITY?: number;
  FUEL_TANK_RIGHT_MAIN_QUANTITY?: number;
  FUEL_TANK_LEFT_MAIN_LEVEL?: number;
  FUEL_TANK_RIGHT_MAIN_LEVEL?: number;
  FUEL_TANK_CENTER_LEVEL?: number;
  FUEL_TANK_CENTER2_LEVEL?: number;
  FUEL_TANK_CENTER3_LEVEL?: number;
  FUEL_TANK_EXTERNAL1_LEVEL?: number;
  FUEL_TANK_EXTERNAL2_LEVEL?: number;
  FUEL_TANK_LEFT_AUX_LEVEL?: number;
  FUEL_TANK_LEFT_TIP_LEVEL?: number;
  FUEL_TANK_RIGHT_AUX_LEVEL?: number;
  FUEL_TANK_RIGHT_TIP_LEVEL?: number;
  // FUELSYSTEM_TANK_TOTAL_WEIGHT_1,
  FUELSYSTEM_TANK_WEIGHT_1?: number;
  // LOCAL_TIME,
  // TIME_ZONE_OFFSET,
  ATC_MODEL?: string;
  FUEL_TOTAL_QUANTITY_WEIGHT?: number;
  SIM_ON_GROUND?: number;
  TITLE?: 'string';
  PLANE_LATITUDE?: number;
  PLANE_LONGITUDE?: number;
  GPS_GROUND_SPEED?: number;
  GPS_POSITION_LAT?: number;
  GPS_POSITION_LON?: number;
  LOCAL_TIME?: number;
  TIME_ZONE_OFFSET?: number;
}

// enum CrashFlag {
//   C0 = 'None',
//   C2 = 'Mountain',
//   C4 = 'General',
//   C6 = 'Building',
//   C8 = 'Splash',
//   C10 = 'Gear up',
//   C12 = 'Overstress',
//   C14 = 'Building2',
//   C16 = 'Aircraft',
//   C18 = 'Fuel Truck',
// }

// CAMERA_STATE
// 2 = Cockpit
// 3 = External/Chase
// 4 = Drone
// 5 = Fixed on Plane
// 6 = Environment
// 7 = Six DoF
// 8 = Gameplay
// 9 = Showcase
// 10 = Drone Aircraft
// 11 = Waiting
// 12 = World Map
// 13 = Hangar RTC
// 14 = Hangar Custom
// 15 = Menu RTC
// 16 = In-Game RTC
// 17 = Replay
// 19 = Drone Top-Down
// 21 = Hangar
// 24 = Ground
// 25 = Follow Traffic Aircraft
