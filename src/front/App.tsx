import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './features/auth/authContext/AuthProvider';
import { Router } from './Router';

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
      <AuthProvider>
        <Router />
      </AuthProvider>
    </QueryClientProvider>
  );
}
