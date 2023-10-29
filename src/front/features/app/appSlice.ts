import { createSlice } from '@reduxjs/toolkit';
import type { AppThunk, RootState } from '../../store';

// Define a type for the slice state
interface AppState {
  signedIn: boolean;
  ready: boolean;
}

// Define the initial state using that type
const initialState: AppState = {
  signedIn: false,
  ready: false,
};

export const getThemOutOfHere = (): AppThunk => (dispatch) => {
  dispatch({ type: 'SIGN_OUT' });
  dispatch(appStateLogOut());
  localStorage.clear();
  sessionStorage.clear();
  window.location.href = `/`;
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
    },
    setAppReady: (state) => {
      state.ready = true;
    },
    setAppNotReady: (state) => {
      state.ready = false;
    },
  },
});

export const { appStateSignIn, appStateLogOut, setAppReady, setAppNotReady } =
  appSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const authStatus = (state: RootState) => state.app.signedIn;
export const appReady = (state: RootState) => state.app.ready;

export default appSlice.reducer;
