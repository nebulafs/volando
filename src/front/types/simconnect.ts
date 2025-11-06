// Camera state enum
export enum CameraState {
  COCKPIT = 2,
  EXTERNAL_CHASE = 3,
  DRONE = 4,
  FIXED_ON_PLANE = 5,
  ENVIRONMENT = 6,
  SIX_DOF = 7,
  GAMEPLAY = 8,
  SHOWCASE = 9,
  DRONE_AIRCRAFT = 10,
  WAITING = 11,
  WORLD_MAP = 12,
  HANGAR_RTC = 13,
  HANGAR_CUSTOM = 14,
  MENU_RTC = 15,
  IN_GAME_RTC = 16,
  REPLAY = 17,
  DRONE_TOP_DOWN = 19,
  HANGAR = 21,
  GROUND = 24,
  FOLLOW_TRAFFIC_AIRCRAFT = 25,
}

// Crash flag values
export enum CrashFlag {
  NO_CRASH = 0,
  MOUNTAIN = 2,
  GENERAL = 4,
  BUILDING = 6,
  SPLASH = 8,
  GEAR_UP = 10,
  OVERSTRESS = 12,
  BUILDING2 = 14,
  AIRCRAFT = 16,
  FUEL_TRUCK = 18,
}

// Ground state values
export enum GroundState {
  IN_AIR = 0,
  ON_GROUND = 1,
}

export interface SimValues {
  // Camera and view state
  CAMERA_STATE?: CameraState;

  // Aircraft identification
  ATC_MODEL?: string;           // ATC identification model of the aircraft
  TITLE?: string;              // Title of the loaded aircraft

  // Position and navigation
  PLANE_LATITUDE?: number;     // Latitude of aircraft position in radians
  PLANE_LONGITUDE?: number;    // Longitude of aircraft position in radians
  GPS_GROUND_SPEED?: number;   // Ground speed in knots
  GPS_POSITION_LAT?: number;   // GPS latitude position in radians
  GPS_POSITION_LON?: number;   // GPS longitude position in radians
  PLANE_TOUCHDOWN_LATITUDE?: number; // Latitude where aircraft last touched down in radians
  PLANE_TOUCHDOWN_LONGITUDE?: number; // Longitude where aircraft last touched down in radians

  // Aircraft status
  SIM_ON_GROUND?: GroundState; // Whether aircraft is on ground (0 = in air, 1 = on ground)
  CRASH_FLAG?: CrashFlag;      // Crash status (0 = no crash, other values = various crash types)
  PLANE_TOUCHDOWN_NORMAL_VELOCITY?: number; // Normal velocity at touchdown in feet/second

  // Brakes
  BRAKE_PARKING_POSITION?: 0 | 1; // Parking brake state (0 = released, 1 = engaged)

  // Fuel system (quantities in gallons, weights in pounds)
  FUEL_TOTAL_QUANTITY_WEIGHT?: number; // Total fuel quantity in pounds
  FUEL_TANK_LEFT_MAIN_CAPACITY?: number; // Left main fuel tank capacity in gallons
  FUEL_TANK_LEFT_MAIN_QUANTITY?: number; // Left main fuel tank quantity in gallons
  FUEL_TANK_RIGHT_MAIN_CAPACITY?: number; // Right main fuel tank capacity in gallons
  FUEL_TANK_RIGHT_MAIN_QUANTITY?: number; // Right main fuel tank quantity in gallons
  FUEL_TANK_LEFT_MAIN_LEVEL?: number; // Left main fuel tank level as percentage (0-100)
  FUEL_TANK_RIGHT_MAIN_LEVEL?: number; // Right main fuel tank level as percentage (0-100)
  FUEL_TANK_CENTER_LEVEL?: number; // Center tank fuel level as percentage (0-100)
  FUEL_TANK_CENTER2_LEVEL?: number; // Second center tank fuel level as percentage (0-100)
  FUEL_TANK_CENTER3_LEVEL?: number; // Third center tank fuel level as percentage (0-100)
  FUEL_TANK_EXTERNAL1_LEVEL?: number; // External tank 1 fuel level as percentage (0-100)
  FUEL_TANK_EXTERNAL2_LEVEL?: number; // External tank 2 fuel level as percentage (0-100)
  FUEL_TANK_LEFT_AUX_LEVEL?: number; // Left auxiliary tank fuel level as percentage (0-100)
  FUEL_TANK_LEFT_TIP_LEVEL?: number; // Left tip tank fuel level as percentage (0-100)
  FUEL_TANK_RIGHT_AUX_LEVEL?: number; // Right auxiliary tank fuel level as percentage (0-100)
  FUEL_TANK_RIGHT_TIP_LEVEL?: number; // Right tip tank fuel level as percentage (0-100)
  FUELSYSTEM_TANK_WEIGHT_1?: number; // Fuel weight in tank 1 in pounds

  // Time values (in seconds)
  LOCAL_TIME?: number;         // Local time at aircraft location in seconds
  TIME_ZONE_OFFSET?: number;   // Time zone offset in seconds
  ZULU_TIME?: number;          // Time in seconds since midnight UTC (0-86399)
  ZULU_DAY_OF_MONTH?: number;  // Day of month in ZULU time
  ZULU_MONTH_OF_YEAR?: number; // Month of year in ZULU time
  ZULU_YEAR?: number;          // Year in ZULU time
}
