import { RouteObject } from 'react-router-dom';
import { ErrorPage } from '../ErrorPage';
import { Landing } from '../features/landing';
import { Offline } from '../features/offline/Offline';
// import { Register } from "../features/register";

export const publicRoutes: RouteObject[] = [
  {
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        element: <Landing />,
        loader: async () => {
          const auth = window.api.getAuth();
          // const isAuth = store.getState().app.signedIn;
          // if (!isAuth) {
          //   redirect(screenroutes.DASHBOARD);
          // }
          return auth;
        },
      },
      {
        path: '/offline',
        element: <Offline />,
      },
      {
        path: '*',
        element: <Landing />,
        loader: async () => {
          const auth = window.api.getAuth();
          // const isAuth = store.getState().app.signedIn;
          // if (!isAuth) {
          //   redirect(screenroutes.DASHBOARD);
          // }
          return auth;
        },
      },
    ],
  },
];
