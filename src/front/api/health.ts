import axios from 'axios';

export const getHealth = async () => {
  const baseUrl = await window.api.getBaseUrl();

  return await axios.get(`${baseUrl}/health`);
};
