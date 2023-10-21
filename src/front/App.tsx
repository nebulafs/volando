import { AuthProvider } from './features/auth/authContext/AuthProvider';
import { Router } from './Router';

export function App() {
  // useEffect(() => {
  //   (async function () {
  // const status = await api.simStatus();
  // setSimStatus(status);
  //   })();
  // }, [api]);

  const page = window.location;
  console.log(page);

  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}
