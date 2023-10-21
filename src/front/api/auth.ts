import axios from 'axios';
import { ILogin } from '../types/auth';
import { BASE_URL, base } from './base';

type LoginResponse = {
  token: string;
  refreshToken: string;
};

export const login = (data: ILogin) =>
  axios.post<LoginResponse>(`${BASE_URL}/v1/signIn`, data);
