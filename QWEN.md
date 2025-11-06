# Volando - Nebula Flight Client

## Overview

Volando is an Electron-based desktop application that serves as a client for the Nebula flight service. It connects to Microsoft Flight Simulator 2020 via the MSFS SimConnect API to read flight data and transmit it to the Nebula API for flight tracking, recording, and reporting.

## Project Structure

```
src/
├── front/                  # React frontend components
│   ├── api/               # API integration with Nebula backend
│   ├── features/          # React feature modules
│   ├── routes/            # React Router configuration
│   └── types/             # TypeScript type definitions
├── simconnect/            # MSFS SimConnect integration
├── ipcHandlers/           # Electron IPC communication
├── helpers/               # Utility functions
├── types/                 # TypeScript type definitions
├── utils/                 # General utility functions
├── index.ts              # Electron main process
├── preload.ts            # Electron preload script
├── renderer.ts           # Electron renderer process
├── store.ts              # Electron store configuration
└── ...
```

## Key Features

### 1. MSFS Integration

- Connects to Microsoft Flight Simulator 2020 using `node-simconnect` and `msfs-simconnect-api-wrapper`
- Reads flight data including GPS position, fuel levels, touchdown data, camera state, and more
- Monitors simulator status to detect when the user is in flight

### 2. Flight Recording System

- Tracks flight state through an XState state machine with states: idle, connected, ready, recording, landed, failure
- Records flight data at takeoff (location, fuel, time) and landing (location, fuel, time)
- Automatically detects when a flight is completed based on parking brake engagement and touchdown

### 3. Nebula API Integration

- Communicates with the Nebula backend API for flight submission and user management
- Handles authentication with access/refresh token management
- Provides flight data to the Nebula service for tracking and reporting

### 4. UI Components

- Built with React and TypeScript
- Uses Chakra UI for component library
- Implements Redux Toolkit for state management
- Uses React Query for server state management
- Implements a responsive design with modern UI patterns

## Architecture

### Main Process (index.ts)

- Manages the Electron application lifecycle
- Handles the connection to MSFS through SimConnect
- Sets up IPC handlers to communicate with the renderer process
- Exposes the API to the renderer via preload script

### Preload Script (preload.ts)

- Safely exposes specific APIs to the renderer process using `contextBridge`
- Prevents direct access to Node.js APIs in the renderer for security
- Exposes the `window.api` object with functions for sim status, values, authentication, and flight control

### Renderer Process (React)

- Implements the user interface using React components
- Uses Redux for application state management
- Polls sim values every 1.5 seconds to keep UI updated
- Communicates with the main process via the exposed API

### SimConnect Integration

- Uses the `msfs-simconnect-api-wrapper` package for communication with MSFS
- Implements automatic reconnection with retry logic
- Monitors specific SimVars including camera state, GPS position, fuel levels, and aircraft status
- Uses XState to manage the connection and flight recording state

## Key Files and Components

### State Management

- **store.ts**: Electron store for persistent data
- **simconnect/state.ts**: XState machine for managing flight recording states
- **front/store.ts**: Redux store for UI state
- **front/features/app/appSlice.ts**: Main Redux slice for application state

### IPC Handlers

- **ipcHandlers/auth/authHandlers.ts**: Authentication state management
- **ipcHandlers/flight/flightHandlers.ts**: Flight recording and submission logic

### API Integration

- **front/api/base.ts**: Axios configuration with interceptors for authentication
- **front/api/**: Various API modules for authentication, assignments, companies, planes, etc.

### Flight Data Management

- **helpers/storeValues.ts**: Functions for recording start/end flight values
- **simconnect/connectToSim.ts**: Core SimConnect integration logic

## Camera State Detection

The application uses `CAMERA_STATE` variable to detect the simulator state:

- 2 = Cockpit
- 3 = External/Chase
- 4 = Drone
- 5 = Fixed on Plane
- Other states correspond to menu systems, hangar, etc.

The app specifically monitors for states 2 and 4 to determine when the user is actively in flight.

## Flight Recording Flow

1. User enters cockpit (CAMERA_STATE 2 or 4)
2. Application transitions to "ready" state
3. User starts recording via UI
4. Application transitions to "recording" state
5. When user lands and engages parking brake, transitions to "landed" state
6. User submits flight data to Nebula API
7. Application transitions back to "connected" state

## Environment Configuration

The application uses environment variables for API configuration:

- `BASE_URL_PROD` and `BASE_URL` for API endpoints
- `API_TOKEN` for API authentication

## Dependencies

### Key Dependencies

- `electron`: Core desktop application framework
- `react` + `react-dom`: Frontend UI library
- `@reduxjs/toolkit`: State management
- `@tanstack/react-query`: Server state management
- `@chakra-ui/react`: Component library
- `node-simconnect` and `msfs-simconnect-api-wrapper`: MSFS connectivity
- `xstate`: State machine implementation
- `axios`: HTTP client for API communication

### Build Dependencies

- `electron-forge`: Build and packaging tools
- `@electron-forge/plugin-webpack`: Webpack integration
- `typescript`: Type safety
- `sass`: CSS preprocessor

## Development

The application uses Electron Forge for building and packaging. It includes:

- Webpack configuration for both main and renderer processes
- TypeScript compilation
- ESLint for code quality
- Prettier for code formatting

## Known Issues

- Sim status detection when disconnecting from MSFS (TODO in README)
- Camera state is used to detect when user is in sim, but this might not be foolproof

## Deployment

The application can be packaged using Electron Forge commands:

- `npm run package`: Creates a packaged version
- `npm run make`: Creates distributable installers
- `npm run publish`: Publishes to GitHub releases
