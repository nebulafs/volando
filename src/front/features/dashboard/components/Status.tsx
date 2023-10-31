import { Alert, AlertTitle, Box, Text } from '@chakra-ui/react';
import { selectSimStatus, selectSimValues } from '../../app/appSlice';
import { useAppSelector } from '../../../store';

const styles = {
  wrapper: {
    marginTop: 4,
    marginBottom: 4,
    paddingTop: 2,
    borderTop: '1px solid #ccc',
  },
  plane: {
    background: 'blue.500',
    padding: 2,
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
    return <Text>🔴 MSFS Not connected</Text>;
  }

  return (
    <Box sx={styles.wrapper}>
      <Alert status="info" mt={4}>
        <AlertTitle>🟢 Connected to MSFS</AlertTitle>
      </Alert>
      <Box sx={styles.plane}>
        <Text>
          Current plane: <strong>{values.TITLE}</strong>
        </Text>
        <Text>
          Status:{' '}
          <strong>
            {values.SIM_ON_GROUND === 1 ? 'On the ground' : 'Airborne'}
          </strong>
        </Text>
      </Box>
    </Box>
  );
};
