import Store from 'electron-store';

const schema = {
  isAuth: {
    type: 'boolean',
    default: false,
  },
  accessToken: {
    type: 'string',
  },
  refreshToken: {
    type: 'string',
  },
  userId: {
    type: 'string',
  },
  flight: {
    type: 'object',
    properties: {
      lat1: {
        type: 'number',
      },
      lon1: {
        type: 'number',
      },
      latland: {
        type: 'number',
      },
      lonland: {
        type: 'number',
      },
      fuelstart: {
        type: 'number',
      },
      fuelstop: {
        type: 'number',
      },
      atcModel: {
        type: 'string',
      },
      fsTimeStop: {
        type: 'number',
      },
      fsTimeStart: {
        type: 'number',
      },
      systemStartTimestamp: {
        type: 'number',
      },
      actualFlightDuration: {
        type: 'number',
      },
    },
  },
};

export const store = new Store({
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  schema,
  encryptionKey: 'just a little touch of duh',
});
