export type RecordedFlight = {
  lat1: number;
  lon1: number;
  latland: number;
  lonland: number;
  fuelstart: number;
  fuelstop: number;
  atcModel: string;
  fsTimeStop: number;
  fsTimeStart: number;
  actualFlightDuration?: number; // Actual duration in seconds (not affected by sim time changes/accel)
  aircraftId?: string;
  assignmentId?: string;
};

export type ValidateSimDataPayload = {
  id: string;
  lat: number;
  lon: number;
  atcModel: string;
  clientVersion: string;
};
