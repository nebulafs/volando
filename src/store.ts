import Store from 'electron-store';

// type AcarsPirep = {
//   lat1: number
//   lon1: number
//   latland: number
//   lonland: number
//   fuelstart: number
//   fuelstop: number
//   atcModel: string
//   fstimeoff: number
//   fstimeon: number
//   // actualNM: number
// }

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
      fstimeoff: {
        type: 'number',
      },
      fstimeon: {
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
