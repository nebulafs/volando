export type NewPlaneModel = {
  name: string;
  type: string;
  basePrice: number;
  seats: number;
  cargo: number;
  totalFuel: number;
  mtow: number;
  rentable: boolean;
  inProduction: boolean;
  aircraftType: AircraftType;
  engines: number;
  typeEngines: TypeEngines;
  emptyWeight: number;
  atcModel: string;
};

export interface PlaneModel {
  id: string;
  type: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  basePrice: number;
  seats: number;
  cargo: number;
  totalFuel: number;
  emptyWeight: number;
  mtow: number;
  engines: number;
  inProduction: boolean;
  rentable: boolean;
  aircraftType: AircraftType;
  typeEngines: TypeEngines;
  atcModel: string;
}

export type AircraftType = 'landplane' | 'seaplane' | 'helicopter';
export type TypeEngines = 'piston' | 'turboprop' | 'jet' | 'electric';

export interface Plane {
  id: string;
  createdAt: string;
  updatedAt: string;
  registration: string;
  planeModelsId: string;
  locationId: string;
  userId?: string;
  price?: number;
  status: string;
  airworthy: boolean;
  currentFuel: number;
  model: PlaneModel;
}
