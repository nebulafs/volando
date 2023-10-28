import { Action, configureStore, ThunkAction } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

import appReducer from './features/app/appSlice';
// import airportsReducer from "./features/airports/airportsSlice";
import planesReducer from './features/planes/planesSlice';
// import assignmentsReducer from "./features/assignments/assignmentsSlice";
// import userReducer from "./features/user/userSlice";
// import logsReducer from "./features/flyLogs/logsSlice";
import companiesReducer from './features/companies/companiesSlice';

export const store = configureStore({
  reducer: {
    // airports: airportsReducer,
    app: appReducer,
    // assignments: assignmentsReducer,
    companies: companiesReducer,
    // logs: logsReducer,
    planes: planesReducer,
    // user: userReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
