import { User } from '../types/user';
import { base } from './base';

export const getUser = () => base.get<User>('/users/v1/user');
