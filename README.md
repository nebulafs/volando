# VOLANDO

Client for Omega service.

## Accessing the backend from React

A new `api` object exists in the `window` object that allows React to access the backend features.

```
 api: {
      values: () => Record<string, any>;
      simStatus: () => string;
      setIsAuth: (arg0: boolean) => void;
      setAccessToken: (token: string) => void;
      setRefreshToken: (token: string) => void;
      setUserId: (id: string) => void;
      getAuth: () => Auth;
      flightRecord: () => void;
      flightStop: () => RecordedFlight;
      setFuelWeight: (fuel: number) => void;
      logToFile: (message: text) => void;
    };
```

## Detecting the sim state

Use the `CAMERA STATE` to figure out where the sim currently is:

```
Enum:

2 = Cockpit
3 = External/Chase
4 = Drone
5 = Fixed on Plane
6 = Environment
7 = Six DoF
8 = Gameplay
9 = Showcase
10 = Drone Aircraft
11 = Waiting
12 = World Map
13 = Hangar RTC
14 = Hangar Custom
15 = Menu RTC
16 = In-Game RTC
17 = Replay
19 = Drone Top-Down
21 = Hangar
24 = Ground
25 = Follow Traffic Aircraft
```

https://docs.flightsimulator.com/html/Programming_Tools/SimVars/Camera_Variables.htm

## Sim pause state

`SystemEvents.PAUSE_EX1`

- PAUSE_STATE_FLAG_OFF 0 // No Pause
- PAUSE_STATE_FLAG_PAUSE 1 // "full" Pause (sim + traffic + etc...)
- PAUSE_STATE_FLAG_PAUSE_WITH_SOUND 2 // FSX Legacy Pause (not used anymore)
- PAUSE_STATE_FLAG_ACTIVE_PAUSE 4 // Pause was activated using the "Active Pause" Button
- PAUSE_STATE_FLAG_SIM_PAUSE 8 // Pause the player sim but traffic, multi, etc... will still run

# TODO

- Sim status (`SystemEvents.SIM`) goes to 0 and never goes back when disconnecting MSFS. We could use this to listen and treat as a disconnection, trying to connect again.
