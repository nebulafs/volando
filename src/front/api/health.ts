import axios from 'axios';
import { VersionInfo } from '../../types/version';
import { base } from './base';

export const getHealth = async () => {
  const baseUrl = await window.api.getBaseUrl();

  return await axios.get(`${baseUrl}/health`);
};

export const getVersion = async () => {
  const response = await base.get<VersionInfo>('/version');
  return response.data;
};
