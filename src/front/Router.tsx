import { Outlet, RouterProvider, createHashRouter } from 'react-router-dom';
import { useAuth } from './features/auth/authContext/useAuth';
import { ErrorPage } from './ErrorPage';
import { publicRoutes } from './routes/public';
import { privateRoutes } from './routes/private';
import { screenroutes } from './routes/screenroutes';

const Root = () => {
  return (
    <div className="main">
      <div className="outlet">
        <Outlet />
      </div>
    </div>
  );
};

export const Router = () => {
  const { auth } = useAuth();

  const router = createHashRouter([
    {
      path: screenroutes.ROOT,
      element: <Root />,
      errorElement: <ErrorPage />,
      children: auth ? privateRoutes : publicRoutes,
    },
  ]);
  return <RouterProvider router={router} />;
};
