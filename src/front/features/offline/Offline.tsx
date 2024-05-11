import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Text } from '@chakra-ui/react';

import { getHealth } from '../../api/health';
import { useAppDispatch } from '../../store';
import { setServerOnline } from '../app/appSlice';
import { debounce } from 'lodash';

export const Offline = () => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const checkHealth = async () => {
    const res = await getHealth();
    if (res.status === 200) {
      dispatch(setServerOnline());
      navigate('/');
    }
  };

  const debouncedReturn = debounce(() => setIsLoading(false), 1000);

  const handleTryAgain = async () => {
    setIsLoading(true);
    try {
      await checkHealth();
      return;
    } catch (error) {
      debouncedReturn();
      console.log(error);
      return;
    }
  };

  return (
    <Box
      height="100vh"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignContent="center"
      alignItems="center"
    >
      <Box textAlign="center">
        <Text fontSize="5xl">💩</Text>
        <Text size="lg">Our systems seem to be offline</Text>
      </Box>
      <Box mt={3}>
        <Button onClick={handleTryAgain} isLoading={isLoading}>
          Try again
        </Button>
      </Box>
    </Box>
  );
};
