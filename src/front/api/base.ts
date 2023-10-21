import axios, { AxiosError } from 'axios';

export const BASE_URL = 'http://localhost:5000';

export const base = axios.create({
  baseURL: BASE_URL,
});

base.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem('token');
    config.headers.Authorization = `Bearer ${token}`;

    return config;
  },
  (error) => Promise.reject(error)
);

// base.interceptors.response.use(
//   (res) => res,
//   async (error: AxiosError) => {
//     if (error.response?.status === 401) {
//       if (error.config === undefined) {
//         return Promise.reject(error.response);
//       }
//       try {
//         // prepare data
//         const rT = localStorage.getItem("refreshToken");
//         // const { user } = store.getState();

//         // check it exists
//         if (!rT || user.user?.id === undefined) {
//           store.dispatch(getThemOutOfHere());
//           return Promise.reject(error.response);
//         }

//         // get new token
//         const data = {
//           id: user.user.id,
//           refreshToken: rT,
//         };

//         const response = await requestNewToken(data);
//         const { token, refreshToken } = response.data;
//         localStorage.setItem("token", token);
//         localStorage.setItem("refreshToken", refreshToken);
//         error.config.headers.Authorization = `Bearer ${token}`;
//         return api(error.config);
//       } catch (err) {
//         const error = err as any;
//         store.dispatch(getThemOutOfHere());
//         return Promise.reject(error.response);
//       }
//     }
//     if (error.response?.status === 403) {
//       store.dispatch(getThemOutOfHere());
//       return Promise.reject(error.response);
//     }

//     return Promise.reject(error.response);
//   },
// );
