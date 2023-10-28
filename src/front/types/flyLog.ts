import { Assignment } from "./assignments";

export interface FlyLog {
  id: string;
  date: Date;
  assignmentsId: string;
  assignment: Assignment;
  planeId: string | null;
  planeModel: string | null;
  companyId: string | null;
  duration: number;
  timeTo: number;
  timeLand: number;
  fuelUsed: number;
  distance: number;
}
