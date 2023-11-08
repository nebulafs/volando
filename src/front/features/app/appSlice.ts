import { createSlice } from '@reduxjs/toolkit';
import type { AppThunk, RootState } from '../../store';

interface AppState {
  signedIn: boolean;
  ready: boolean;
  status: string;
  simValues: Record<string, any>;
  userId: string | null;
  assignment: string | null;
}

const initialState: AppState = {
  signedIn: false,
  ready: false,
  status: 'idle',
  simValues: {},
  userId: null,
  assignment: null,
};

export const getThemOutOfHere = (): AppThunk => (dispatch) => {
  dispatch({ type: 'SIGN_OUT' });
  localStorage.clear();
  sessionStorage.clear();
  window.api.clearStore();
  dispatch(appStateLogOut());
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    appStateSignIn: (state) => {
      state.signedIn = true;
    },
    appStateLogOut: (state) => {
      state.signedIn = false;
      state.userId = null;
      state.simValues = {};
    },
    setAppReady: (state) => {
      state.ready = true;
    },
    setAppNotReady: (state) => {
      state.ready = false;
    },
    setSimStatus: (state, action) => {
      state.status = action.payload;
    },
    setSimValues: (state, action) => {
      state.simValues = action.payload;
    },
    setUserId: (state, action) => {
      state.userId = action.payload;
    },
    setAssignment: (state, action) => {
      state.assignment = action.payload;
    },
    clearAssignment: (state) => {
      state.assignment = null;
    },
  },
});

export const {
  appStateSignIn,
  appStateLogOut,
  setAppReady,
  setAppNotReady,
  setSimStatus,
  setSimValues,
  setUserId,
  setAssignment,
  clearAssignment,
} = appSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const authStatus = (state: RootState) => state.app.signedIn;
export const appReady = (state: RootState) => state.app.ready;
export const selectSimStatus = (state: RootState) => state.app.status;
export const selectSimValues = (state: RootState) => state.app.simValues;
export const selectUserId = (state: RootState) => state.app.userId;
export const selectAssignment = (state: RootState) => state.app.assignment;

export default appSlice.reducer;
