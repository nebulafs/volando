import { createMachine, assign } from 'xstate';

interface Context {
  retries: number;
}

export const statusMachine = createMachine<Context>({
  id: 'fetch',
  initial: 'idle',
  context: {
    retries: 0,
  },
  states: {
    idle: {
      on: {
        CONNECT: 'connected',
      },
    },
    connected: {
      on: {
        READY: 'ready',
        LOST: 'idle',
      },
    },
    ready: {
      on: {
        RECORD: 'recording',
        LOST: 'idle',
      },
    },
    recording: {
      on: {
        LAND: 'landed',
        LOST: 'idle',
      },
    },
    landed: {
      on: {
        SUBMITTED: 'idle',
        LOST: 'idle',
        REJECT: 'failure',
      },
    },
    // ready: {
    //   type: 'final'
    // },
    failure: {
      on: {
        RETRY: {
          target: 'landed',
          actions: assign({
            retries: (context, event) => context.retries + 1,
          }),
        },
      },
    },
  },
});
