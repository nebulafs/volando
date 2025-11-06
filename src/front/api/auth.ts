import axios from 'axios';
import { ILogin } from '../types/auth';
import { User } from '../types/user';

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  id: string;
  user: User | Record<any, any>;
};

export const login = async (data: ILogin) => {
  const baseUrl = await window.api.getBaseUrl();
  return axios.post<LoginResponse>(`${baseUrl}/v1/signIn`, data);
};

type RequestTokenPayload = {
  id: string;
  refreshToken: string;
};

export const requestNewToken = async (data: RequestTokenPayload) => {
  const baseUrl = await window.api.getBaseUrl();
  return axios.post<LoginResponse>(`${baseUrl}/v1/refreshToken`, data);
};
