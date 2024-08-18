// import { AppThunk } from '../../store';
// import { readToken } from '../auth/helpers/storage';
// import { fetchCompanies } from '../companies/companiesSlice';
// import { fetchPlaneModels } from '../planes/planesSlice';
// import { fetchUser } from "../user/userSlice";
// import { appStateSignIn, setAppReady } from './appSlice';

// export const appInit = (): AppThunk => async (dispatch) => {
//   dispatch({ type: 'APP_INIT' });
//   const token = readToken();

//   if (token) {
//     dispatch(appStateSignIn());
//     await Promise.all([
//       // dispatch(fetchUser()),
//       dispatch(fetchPlaneModels()),
//       dispatch(fetchCompanies()),
//     ]);
//     // const { app, user }= getState()
//   }
//   dispatch(setAppReady());
//   return dispatch({ type: 'APP_INIT_END' });
// };

// export const appReLogin = (): AppThunk => async (dispatch) => {
//   dispatch({ type: 'APP_RELOGIN_INIT' });
//   const token = readToken();

//   if (token) {
//     dispatch(appStateSignIn());
//     return dispatch({ type: 'APP_RELOGIN_END' });
//   }

//   return dispatch({ type: 'APP_RELOGIN_FAILED' });
// };
