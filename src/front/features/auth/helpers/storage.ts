export const storeTokens = (token: string, refreshToken: string) => {
  localStorage.setItem('token', token);
  localStorage.setItem('refreshToken', refreshToken);
  // send the tokens to be stored in the BE
  window.api.setToken(token);
  window.api.setRefreshToken(refreshToken);
};

export const readToken = () => localStorage.getItem('token');
export const readRefreshToken = () => localStorage.getItem('refreshToken');
