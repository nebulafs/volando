export const storeTokens = (accessToken: string, refreshToken: string) => {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
  // send the tokens to be stored in the BE
  window.api.setAccessToken(accessToken);
  window.api.setRefreshToken(refreshToken);
};

export const readToken = () => localStorage.getItem('accessToken');
export const readRefreshToken = () => localStorage.getItem('refreshToken');
