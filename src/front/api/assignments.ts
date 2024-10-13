import { RecordedFlight, ValidateSimDataPayload } from '../../types/flight';
import { Assignment } from '../types/assignments';
import { base } from './base';

export const getPilotAssignments = () =>
  base.get<Assignment[]>(`/assignments/v1/assignments`);

export const cancelAssignment = async (id: string) =>
  await base.delete(`/assignments/v1/assignment/${id}/cancel`);

interface PirepResponse {
  assignedXP: number;
  newXP: number;
  hasLevelUp: boolean;
}

export const reportAssignmentPirep = async (data: RecordedFlight) =>
  await base.post<PirepResponse>(`/assignments/v1/assignment/pirep`, data);

export const validateSimData = async (data: ValidateSimDataPayload) =>
  await base.post('/assignments/v1/assignment/validate', data);
