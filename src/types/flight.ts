export type RecordedFlight = {
  lat1: number;
  lon1: number;
  latland: number;
  lonland: number;
  fuelstart: number;
  fuelstop: number;
  atcModel: string;
  fstimeoff: number;
  fstimeon: number;
  aircraftId?: string;
  assignmentId?: string;
};

export type ValidateSimDataPayload = {
  id: string;
  lat: number;
  lon: number;
  atcModel: string;
};
