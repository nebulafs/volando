export type Auth = {
  isAuth: boolean;
  token: string | null;
  refreshToken: string | null;
  userId: string | null;
};
