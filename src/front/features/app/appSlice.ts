import { createSlice } from '@reduxjs/toolkit';
import type { AppThunk, RootState } from '../../store';
import { Root } from 'react-dom/client';

// Define a type for the slice state
interface AppState {
  signedIn: boolean;
  ready: boolean;
  status: string;
  simValues: Record<string, any>;
  userId: string | null;
}

// Define the initial state using that type
const initialState: AppState = {
  signedIn: false,
  ready: false,
  status: 'idle',
  simValues: {},
  userId: null,
};

export const getThemOutOfHere = (): AppThunk => (dispatch) => {
  dispatch({ type: 'SIGN_OUT' });
  localStorage.clear();
  sessionStorage.clear();
  window.api.clearStore();
  dispatch(appStateLogOut());
  // window.location.href = `/main-window`;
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
} = appSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const authStatus = (state: RootState) => state.app.signedIn;
export const appReady = (state: RootState) => state.app.ready;
export const selectSimStatus = (state: RootState) => state.app.status;
export const selectSimValues = (state: RootState) => state.app.simValues;
export const selectUserId = (state: RootState) => state.app.userId;

export default appSlice.reducer;
