import { Alert, AlertTitle, Box, Flex, Spacer, Text } from '@chakra-ui/react';

import { RecorderButton } from './components/RecorderButton';
import { useAppSelector } from '@/front/store';
import {
  selectSimStatus,
  selectSimValues,
} from '@/front/features/app/appSlice';

export const Status = () => {
  const connnected = useAppSelector(selectSimStatus);
  const values = useAppSelector(selectSimValues);

  if (connnected === 'idle') {
    return (
      <Box pt={2}>
        <Text>🔴 MSFS Not connected</Text>
      </Box>
    );
  }

  return (
    <Box p={4}>
      <Alert status="info">
        <AlertTitle>🟢 Connected to MSFS</AlertTitle>
      </Alert>
      <Flex background="blue.500" p={4}>
        <Box>
          <Text>
            Current plane: <strong>{values.TITLE}</strong>
          </Text>
          <Text>
            Status:{' '}
            <strong>
              {values.SIM_ON_GROUND === 0 ? 'Airborne' : 'On the ground'}
            </strong>
          </Text>
        </Box>
        <Spacer />
        <RecorderButton />
      </Flex>
    </Box>
  );
};
