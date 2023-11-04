import { RouteObject, redirect } from 'react-router-dom';
import { ErrorPage } from '../ErrorPage';
import { Landing } from '../features/landing';
import { screenroutes } from './screenroutes';
import { store } from '../store';
// import { Register } from "../features/register";

export const publicRoutes: RouteObject[] = [
  {
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        element: <Landing />,
        loader: async () => {
          window.api.getAuth();
          const isAuth = store.getState().app.signedIn;
          if (!isAuth) {
            redirect(screenroutes.DASHBOARD);
          }
          return null;
        },
      },
      {
        path: '*',
        element: <Landing />,
        loader: async () => {
          window.api.getAuth();
          const isAuth = store.getState().app.signedIn;
          if (!isAuth) {
            redirect(screenroutes.DASHBOARD);
          }
          return null;
        },
      },
    ],
  },
];
