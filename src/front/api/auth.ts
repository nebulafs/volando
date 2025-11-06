import { ILogin } from '../types/auth';
import { base } from './base';

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  id: string;
  user: any;
};

export const login = (data: ILogin) =>
  base.post<LoginResponse>(`/v1/signIn`, data);

type RequestTokenPayload = {
  id: string;
  refreshToken: string;
};

export const requestNewToken = (data: RequestTokenPayload) =>
  base.post<LoginResponse>(`/v1/refreshToken`, data);
