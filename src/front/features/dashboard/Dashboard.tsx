import { useAuth } from '../auth/authContext/useAuth';

export const Dashboard = () => {
  const { logout } = useAuth();
  const handleLogout = () => {
    logout();
  };
  return (
    <div>
      <h1>Goodie</h1>
      <p>Go</p>
      <p>
        <button onClick={handleLogout}>Log out</button>
      </p>
    </div>
  );
};
