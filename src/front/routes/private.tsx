import { RouteObject, redirect } from 'react-router-dom';
import { Dashboard } from '../features/dashboard';
import { ErrorPage } from '../ErrorPage';
import { NotFound } from '../NotFound';
import { screenroutes } from './screenroutes';
import { store } from '../store';

export const privateRoutes: RouteObject[] = [
  {
    errorElement: <ErrorPage />,
    children: [
      {
        path: screenroutes.DASHBOARD,
        element: <Dashboard />,
        loader: () => {
          const isAuth = store.getState().app.signedIn;
          if (!isAuth) {
            redirect(screenroutes.GUEST);
          }
          return null;
        },
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
];
