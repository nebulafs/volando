# VOLANDO

Client for Omega service.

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
