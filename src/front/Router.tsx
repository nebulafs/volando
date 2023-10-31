import { Outlet, RouterProvider, createHashRouter } from 'react-router-dom';
import { useAuth } from './features/auth/authContext/useAuth';
import { ErrorPage } from './ErrorPage';
import { publicRoutes } from './routes/public';
import { privateRoutes } from './routes/private';
import { screenroutes } from './routes/screenroutes';
import { useAppDispatch } from './store';
import { setSimStatus } from './features/app/appSlice';

const Root = () => {
  const dispatch = useAppDispatch();

  const getValues = async () => {
    const response = await window.api.values();
    console.log(response);
  };

  const getStatus = async () => {
    const response = await window.api.simStatus();
    console.log(response);
    dispatch(setSimStatus(response));
  };

  // get the initial status before polling
  getStatus();

  setInterval(() => {
    getValues();
    getStatus();
  }, 5000);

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
