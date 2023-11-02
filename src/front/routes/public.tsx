import { RouteObject } from 'react-router-dom';
import { ErrorPage } from '../ErrorPage';
// import { NotFound } from '../NotFound';
import { Landing } from '../features/landing';
import { screenroutes } from './screenroutes';
// import { Register } from "../features/register";
// import { ScreenRoutes } from "./screenroutes";

export const publicRoutes: RouteObject[] = [
  {
    errorElement: <ErrorPage />,
    children: [
      {
        path: screenroutes.GUEST,
        element: <Landing />,
        loader: async () => window.api.getAuth(),
      },
      // {
      //   path: ScreenRoutes.REGISTER,
      //   element: <Register />,
      // },
      {
        path: '*',
        element: <Landing />,
        loader: async () => window.api.getAuth(),
      },
    ],
  },
];
