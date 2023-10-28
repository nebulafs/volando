import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './features/auth/authContext/AuthProvider';
import { Router } from './Router';
import { Provider } from 'react-redux';
import { store } from './store';
import { ChakraProvider } from '@chakra-ui/react';
import theme from './theme';

const queryClient = new QueryClient();

export function App() {
  // useEffect(() => {
  //   (async function () {
  // const status = await api.simStatus();
  // setSimStatus(status);
  //   })();
  // }, [api]);

  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ChakraProvider theme={theme}>
          <AuthProvider>
            <Router />
          </AuthProvider>
        </ChakraProvider>
      </Provider>
    </QueryClientProvider>
  );
}
