import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ChakraProvider } from '@chakra-ui/react';

import { AuthProvider } from './features/auth/authContext/AuthProvider';
import { Router } from './Router';
import { Provider } from 'react-redux';
import { store } from './store';
import theme from './theme';
import '@fontsource/inter/400.css';
import '@fontsource/inter/700.css';

const queryClient = new QueryClient();

export function App() {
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
