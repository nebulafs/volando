import { Alert, AlertTitle, Box, Text } from '@chakra-ui/react';
import { selectSimStatus, selectSimValues } from '../../../app/appSlice';
import { useAppSelector } from '../../../../store';
import { RecorderButton } from './components/RecorderButton';

const styles = {
  wrapper: {
    padding: 4,
  },
  plane: {
    background: 'blue.500',
    padding: 4,
  },
};

export const Status = () => {
  // const [planeInfo, setPlaneInfo] = useState<string>('');
  const connnected = useAppSelector(selectSimStatus);
  const values = useAppSelector(selectSimValues);
  // const [simStatus, setSimStatus] = useState<boolean>(false);

  // useEffect(() => {
  //   (async () => {
  //     const plane = await window.api.planeData();
  //     const status = await window.api.simStatus();
  //     console.log(plane);
  //     console.log(status);

  //     // setPlaneInfo(plane)
  //   })();
  // }, [window.api]);

  if (connnected === 'idle') {
    return (
      <Box sx={styles.wrapper}>
        <Text>🔴 MSFS Not connected</Text>
      </Box>
    );
  }

  return (
    <Box sx={styles.wrapper}>
      <Alert status="info">
        <AlertTitle>🟢 Connected to MSFS</AlertTitle>
      </Alert>
      <Box sx={styles.plane}>
        <Text>
          Current plane: <strong>{values.TITLE}</strong>
        </Text>
        <Text>
          Status:{' '}
          <strong>
            {values.SIM_ON_GROUND === 0 ? 'Airborne' : 'On the ground'}
          </strong>
        </Text>
        <RecorderButton />
      </Box>
    </Box>
  );
};
