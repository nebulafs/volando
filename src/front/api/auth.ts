import axios from 'axios';
import { ILogin } from '../types/auth';
import { BASE_URL } from './base';

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  id: string;
  user: any;
};

export const login = (data: ILogin) =>
  axios.post<LoginResponse>(`${BASE_URL}/v1/signIn`, data);

type RequestTokenPayload = {
  id: string;
  refreshToken: string;
};

export const requestNewToken = (data: RequestTokenPayload) =>
  axios.post<LoginResponse>(`${BASE_URL}/v1/refreshToken`, data);
