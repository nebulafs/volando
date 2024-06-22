export type Auth = {
  isAuth: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  userId: string | null;
};
