import Store from 'electron-store';

const schema = {
  isAuth: {
    type: 'boolean',
    default: false,
  },
  token: {
    type: 'string',
  },
  refreshToken: {
    type: 'string',
  },
};

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
export const store = new Store({ schema });
