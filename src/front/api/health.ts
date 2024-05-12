import axios from 'axios';
import { BASE_URL } from './base';

export const getHealth = async () => await axios.get(`${BASE_URL}/health`);
