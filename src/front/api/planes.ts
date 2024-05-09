import { NewPlaneModel, Plane, PlaneModel } from '../types/planes';
import { base } from './base';

export const adminCreateNewPlaneModel = async (data: NewPlaneModel) =>
  await base.post('/planes/v1/admin/model', data);

export const getPlaneModelById = async (id: string) =>
  await base.get<PlaneModel>(`/planes/v1/model/${id}`);

export const getPlaneModels = async () =>
  await base.get<PlaneModel[]>('/planes/v1/models');

export const getPlanesAtAirport = async (icao: string) =>
  await base.get(`/planes/v1/location/${icao}`);

export const getUserPlanes = async () =>
  await base.get('/planes/v1/userPlanes');

export const getUserLockedPlanes = async () =>
  await base.get<Plane | string>('/planes/v1/user-locked');
