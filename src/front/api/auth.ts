import { ILogin } from '../types/auth';
import { base } from './base';

type LoginResponse = {
  token: string;
  refreshToken: string;
};

export const login = (data: ILogin) =>
  base.post<LoginResponse>('/v1/signIn', data);
