import { createSlice } from '@reduxjs/toolkit';
import type { AppThunk, RootState } from '../../store';
import { ServerStatus } from '../../types/app';
import { Plane } from '../../types/planes';
import { SimValues } from '../../types/simconnect';

interface AppState {
  signedIn: boolean;
  ready: boolean;
  status: string;
  simValues: SimValues;
  userId: string | null;
  assignment: string | null;
  lockedPlane: Plane | null;
  server: ServerStatus;
  isVersionOutdated: boolean;
  requiredVersion?: string;
}

const initialState: AppState = {
  signedIn: false,
  ready: false,
  status: 'idle',
  simValues: {},
  userId: null,
  assignment: null,
  lockedPlane: null,
  server: ServerStatus.ONLINE,
  isVersionOutdated: false,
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
    appStateSignIn: (state, action) => {
      state.signedIn = true;
      state.userId = action.payload;
    },
    appStateLogOut: () => initialState,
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
    setAssignment: (state, action) => {
      state.assignment = action.payload;
    },
    clearAssignment: (state) => {
      state.assignment = null;
    },
    setLockedPlane: (state, action) => {
      state.lockedPlane = action.payload;
    },
    clearLockedPlane: (state) => {
      state.lockedPlane = null;
    },
    setServerOffline: (state) => {
      state.server = ServerStatus.OFFLINE;
    },
    setServerOnline: (state) => {
      state.server = ServerStatus.ONLINE;
    },
    setVersionOutdated: (state, action) => {
      state.isVersionOutdated = true;
      state.requiredVersion = action.payload;
    },
    setVersionUpToDate: (state) => {
      state.isVersionOutdated = false;
      state.requiredVersion = undefined;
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
  setAssignment,
  clearAssignment,
  setLockedPlane,
  clearLockedPlane,
  setServerOffline,
  setServerOnline,
  setVersionOutdated,
  setVersionUpToDate,
} = appSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const authStatus = (state: RootState) => state.app.signedIn;
export const appReady = (state: RootState) => state.app.ready;
export const selectSimStatus = (state: RootState) => state.app.status;
export const selectSimValues = (state: RootState) => state.app.simValues;
export const selectUserId = (state: RootState) => state.app.userId;
export const selectAssignment = (state: RootState) => state.app.assignment;
export const selectLockedPlane = (state: RootState) => state.app.lockedPlane;
export const selectServerStatus = (state: RootState) => state.app.server;
export const selectIsVersionOutdated = (state: RootState) => state.app.isVersionOutdated;
export const selectRequiredVersion = (state: RootState) => state.app.requiredVersion;

export default appSlice.reducer;
