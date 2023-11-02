import { UserData } from './components/UserData';
import { PreFlight } from './components/PreFlight';
import { Status } from './components/status/Status';

export const Dashboard = () => {
  return (
    <>
      <UserData />
      <Status />
      <PreFlight />
    </>
  );
};
