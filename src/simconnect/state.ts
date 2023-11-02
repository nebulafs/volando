import { createMachine, assign, interpret } from 'xstate';

interface Context {
  retries: number;
}

const statusMachine = createMachine<Context>({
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
        STOP: 'connected',
        LOST: 'idle',
      },
    },
    recording: {
      on: {
        LAND: 'landed',
        STOP: 'connected',
        LOST: 'idle',
      },
    },
    landed: {
      on: {
        SUBMIT: 'connected',
        LOST: 'idle',
        STOP: 'connected',
        REJECT: 'failure',
      },
    },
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

export const stateService = interpret(statusMachine)
  .onTransition((state) => console.log(state.value))
  .start();
