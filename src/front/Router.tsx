import { useEffect } from 'react';
import { Outlet, RouterProvider, createHashRouter } from 'react-router-dom';
import { useAuth } from './features/auth/authContext/useAuth';
import { ErrorPage } from './ErrorPage';
import { publicRoutes } from './routes/public';
import { privateRoutes } from './routes/private';
import { screenroutes } from './routes/screenroutes';
import { useAppDispatch, useAppSelector } from './store';
import {
  selectSimStatus,
  setSimStatus,
  setSimValues,
} from './features/app/appSlice';
import { OfflineCheck } from './features/offline/OfflineCheck';
import { checkVersion } from './services/versionService';
import { VersionBanner } from './features/version/components/VersionBanner';
import { TitleBar } from './components/TitleBar';

const Root = () => {
  // console.log(window.location.href);
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectSimStatus);
  const getValues = async () => {
    if (status === 'idle') return;

    const response = await window.api.values();
    // console.log(response);
    dispatch(setSimValues(response));
  };

  const getStatus = async () => {
    const response = await window.api.simStatus();
    dispatch(setSimStatus(response));
  };

  // Run version check on startup
  useEffect(() => {
    dispatch(checkVersion());
  }, [dispatch]);

  // get the initial status before polling
  getStatus();

  setInterval(() => {
    getValues();
    getStatus();
  }, 1500);

  return (
    <>
      <TitleBar />
      <div className="main" style={{ height: 'calc(100vh - 32px)' }}>
        <VersionBanner />
        <OfflineCheck />
        <div className="outlet">
          <Outlet />
        </div>
      </div>
    </>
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
