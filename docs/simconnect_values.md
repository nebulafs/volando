# SimConnect Values Documentation

This document describes the Microsoft Flight Simulator simulation variables (SimVars) used in the Volando application. These values are read via SimConnect API to monitor flight status and capture flight data.

https://docs.flightsimulator.com/html/Programming_Tools/SimVars/Simulation_Variables.htm

## Camera State Values

### CAMERA_STATE

- **Type**: Integer
- **Description**: Returns the current camera state in the simulator
- **Values**:
  - 2 = Cockpit
  - 3 = External/Chase
  - 4 = Drone
  - 5 = Fixed on Plane
  - 6 = Environment
  - 7 = Six DoF
  - 8 = Gameplay
  - 9 = Showcase
  - 10 = Drone Aircraft
  - 11 = Waiting
  - 12 = World Map
  - 13 = Hangar RTC
  - 14 = Hangar Custom
  - 15 = Menu RTC
  - 16 = In-Game RTC
  - 17 = Replay
  - 19 = Drone Top-Down
  - 21 = Hangar
  - 24 = Ground
  - 25 = Follow Traffic Aircraft
- **Usage**: Used to determine if the user is in the cockpit (2) or drone view (4) to trigger flight readiness

## Aircraft Position and Navigation Values

### GPS POSITION LAT

- **Type**: Float
- **Description**: Current GPS latitude position
- **Units**: Radians
- **Usage**: Captured as start/end position for flight records

### GPS POSITION LON

- **Type**: Float
- **Description**: Current GPS longitude position
- **Units**: Radians
- **Usage**: Captured as start/end position for flight records

### PLANE_LATITUDE

- **Type**: Float
- **Description**: Latitude of the aircraft's current position
- **Units**: Radians
- **Usage**: Aircraft position tracking

### PLANE_LONGITUDE

- **Type**: Float
- **Description**: Longitude of the aircraft's current position
- **Units**: Radians
- **Usage**: Aircraft position tracking

### PLANE_TOUCHDOWN_LATITUDE

- **Type**: Float
- **Description**: Latitude where the aircraft last touched down
- **Units**: Radians
- **Usage**: Used to detect landing events when combined with parking brake check

### PLANE_TOUCHDOWN_LONGITUDE

- **Type**: Float
- **Description**: Longitude where the aircraft last touched down
- **Units**: Radians
- **Usage**: Used to detect landing events

### GPS GROUND SPEED

- **Type**: Float
- **Description**: Current ground speed of the aircraft
- **Units**: Knots
- **Usage**: Used for flight data recording

## Aircraft Status Values

### SIM ON GROUND

- **Type**: Integer
- **Description**: Indicates if the aircraft is on the ground
- **Values**: 1 (on ground), 0 (in air)
- **Usage**: Used for flight state detection

### CRASH_FLAG

- **Type**: Integer
- **Description**: Indicates if the aircraft has crashed
- **Values**: 0 (no crash), non-zero (crashed)
- **Usage**: Triggers flight reset when crash is detected

### BRAKE PARKING_POSITION

- **Type**: Integer
- **Description**: Parking brake position state
- **Values**: 0 (released), 1 (engaged)
- **Usage**: Combined with touchdown detection to determine landing completion

## Aircraft Identification Values

### ATC_MODEL

- **Type**: String
- **Description**: ATC identification model of the aircraft
- **Usage**: Used for aircraft identification in flight records

### TITLE

- **Type**: String
- **Description**: Title of the loaded aircraft
- **Usage**: Used for flight data logging

## Fuel System Values

### FUEL TOTAL QUANTITY WEIGHT

- **Type**: Float
- **Description**: Total fuel quantity in the aircraft
- **Units**: Pounds
- **Usage**: Captured at flight start/end for fuel consumption tracking

### FUEL TANK LEFT MAIN CAPACITY

- **Type**: Float
- **Description**: Capacity of the left main fuel tank
- **Units**: Gallons
- **Usage**: Fuel system monitoring

### FUEL TANK LEFT MAIN QUANTITY

- **Type**: Float
- **Description**: Current fuel quantity in the left main tank
- **Units**: Gallons
- **Usage**: Fuel level monitoring

### FUEL TANK RIGHT MAIN CAPACITY

- **Type**: Float
- **Description**: Capacity of the right main fuel tank
- **Units**: Gallons
- **Usage**: Fuel system monitoring

### FUEL TANK RIGHT MAIN QUANTITY

- **Type**: Float
- **Description**: Current fuel quantity in the right main tank
- **Units**: Gallons
- **Usage**: Fuel level monitoring

### FUEL TANK LEFT MAIN LEVEL

- **Type**: Float
- **Description**: Fuel level in the left main tank
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK RIGHT MAIN LEVEL

- **Type**: Float
- **Description**: Fuel level in the right main tank
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK CENTER LEVEL

- **Type**: Float
- **Description**: Fuel level in the center tank
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK CENTER2 LEVEL

- **Type**: Float
- **Description**: Fuel level in the second center tank
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK CENTER3 LEVEL

- **Type**: Float
- **Description**: Fuel level in the third center tank
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK EXTERNAL1 LEVEL

- **Type**: Float
- **Description**: Fuel level in external tank 1
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK EXTERNAL2 LEVEL

- **Type**: Float
- **Description**: Fuel level in external tank 2
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK LEFT AUX LEVEL

- **Type**: Float
- **Description**: Fuel level in left auxiliary tank
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK LEFT TIP LEVEL

- **Type**: Float
- **Description**: Fuel level in left tip tank
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK RIGHT AUX LEVEL

- **Type**: Float
- **Description**: Fuel level in right auxiliary tank
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

### FUEL TANK RIGHT TIP LEVEL

- **Type**: Float
- **Description**: Fuel level in right tip tank
- **Units**: Percent (0-100)
- **Usage**: Fuel level monitoring

## FUELSYSTEM_TANK_WEIGHT_1

- **Type**: Float
- **Description**: Fuel weight in tank 1
- **Units**: Pounds
- **Usage**: Used for fuel calculations

## Time Values

https://docs.flightsimulator.com/flighting/html/Programming_Tools/Environment_Variables.htm

### LOCAL TIME

- **Type**: Float
- **Description**: Local time at the aircraft's location
- **Units**: Seconds
- **Usage**: Used for flight time calculations in combination with TIME ZONE OFFSET

### TIME ZONE OFFSET

- **Type**: Float
- **Description**: Time zone offset from local time
- **Units**: Seconds
- **Usage**: Used for flight time calculations in combination with LOCAL TIME

## Aircraft Behavior Values

### PLANE_TOUCHDOWN_NORMAL_VELOCITY

- **Type**: Float
- **Description**: Normal velocity at touchdown
- **Units**: Feet per second
- **Usage**: Used for landing detection and analysis

## Usage in the Application

- **Flight Readiness Detection**: `CAMERA_STATE` is used to detect when the user is in cockpit (2) or drone (4) view to transition to "ready" state
- **Flight Recording Start**: When in "ready" state and aircraft is in cockpit/drone view
- **Flight Recording Stop**: When exiting cockpit/drone view (detected via `CAMERA_STATE`)
- **Landing Detection**: Combination of `PLANE_TOUCHDOWN_LATITUDE` and `BRAKE_PARKING_POSITION` to detect when flight is completed
- **Crash Detection**: `CRASH_FLAG` to reset flight state when a crash occurs
- **Flight Data Recording**: GPS coordinates, fuel levels, and other values for flight reports to the Nebula API
