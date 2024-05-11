import { useNavigate } from 'react-router-dom';

import { ServerStatus } from '../../types/app';
import { useAppSelector } from '../../store';
import { selectServerStatus } from '../app/appSlice';
import { useEffect } from 'react';

export const OfflineCheck: React.FC = () => {
  const serverStatus = useAppSelector(selectServerStatus);
  const navigate = useNavigate();

  useEffect(() => {
    if (serverStatus === ServerStatus.OFFLINE) {
      navigate('/offline');
    }
  }, [navigate, serverStatus]);

  // if server is online do nothing
  return null;
};
