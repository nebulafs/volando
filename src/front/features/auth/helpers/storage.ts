export const storeTokens = (token: string, refreshToken: string) => {
  localStorage.setItem('token', token);
  localStorage.setItem('refreshToken', refreshToken);
};

export const readToken = () => localStorage.getItem('token');
export const readRefreshToken = () => localStorage.getItem('refreshToken');
