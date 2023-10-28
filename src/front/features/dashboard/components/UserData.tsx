import { useQuery } from '@tanstack/react-query';
import { getUser } from '../../../api/user';
import { numberFormat } from '../../../helpers/currency';
import { useAuth } from '../../auth/authContext/useAuth';

export const UserData = () => {
  const { logout } = useAuth();
  const { data, isLoading, isError } = useQuery({
    queryKey: ['user'],
    queryFn: getUser,
  });

  const handleLogout = () => {
    logout();
  };

  if (isLoading) {
    return (
      <div>
        <p>Loading... </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div>
        <p>Oops, something went wrong</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Goodie, {data.data.displayName}</h1>
      <p>Balance: v${numberFormat.format(data.data.Wallet[0].amount)}</p>
      <p>{JSON.stringify(data.data)}</p>
      <p>
        <button onClick={handleLogout}>Log out</button>
      </p>
    </div>
  );
};
