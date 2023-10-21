import { RouteObject } from 'react-router-dom';
import { Dashboard } from '../features/dashboard';
import { ErrorPage } from '../ErrorPage';
import { NotFound } from '../NotFound';
import { screenroutes } from './screenroutes';

export const privateRoutes: RouteObject[] = [
  {
    errorElement: <ErrorPage />,
    children: [
      {
        path: screenroutes.DASHBOARD,
        element: <Dashboard />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
];
