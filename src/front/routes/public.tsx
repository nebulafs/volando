import { RouteObject } from 'react-router-dom';
import { ErrorPage } from '../ErrorPage';
import { Landing } from '../features/landing';
// import { Register } from "../features/register";

export const publicRoutes: RouteObject[] = [
  {
    errorElement: <ErrorPage />,
    children: [
      {
        path: '*',
        element: <Landing />,
        loader: async () => window.api.getAuth(),
      },
    ],
  },
];
