import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../store';
import { appStateLogOut, appStateSignIn } from './appSlice';
import { login } from '../../api/auth';
import { storeTokens } from '../auth/helpers/storage';
import { useAuth } from '../auth/authContext/useAuth';
import { ILogin } from '../../types/auth';
import { screenroutes } from '../../routes/screenroutes';

export const useAuthActions = () => {
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const signIn = async (values: ILogin) => {
    try {
      const { data } = await login(values);
      storeTokens(data.token, data.refreshToken);
      dispatch(appStateSignIn());
      setAuth(true);
      navigate(screenroutes.DASHBOARD);
      // const response = await signInRequest(values);
      // localStorage.setItem("token", response.data.token);
      // localStorage.setItem("refreshToken", response.data.refreshToken);
      // dispatch(appStateSignIn());
      // navigate(ScreenRoutes.DASHBOARD);
      return 200;
    } catch (error) {
      console.error(error);
      return 400;
    }
  };

  const logOut = async () => {
    try {
      localStorage.clear();
      dispatch(appStateLogOut());
      navigate(screenroutes.GUEST);
    } catch (error) {
      console.error(error);
    }
  };

  return { signIn, logOut };
};
