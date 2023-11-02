import { Button, Flex } from '@chakra-ui/react';
import { selectSimStatus } from '../../../../app/appSlice';
import { useAppSelector } from '../../../../../store';

export const RecorderButton = () => {
  const connected = useAppSelector(selectSimStatus);

  const handleStartRecording = async () => {
    await window.api.flightRecord();

    window.api.simStatus();
    window.api.values();
  };

  const handleSubmitRecording = async () => {
    await window.api.flightStop();

    window.api.simStatus();
    window.api.values();
  };

  const handleResetFlight = () => {
    window.api.flightReset();
  };

  // the states

  if (connected === 'ready') {
    return (
      <Button
        colorScheme="yellow"
        mt={4}
        variant="solid"
        onClick={handleStartRecording}
      >
        Start flight
      </Button>
    );
  }

  if (connected === 'recording') {
    return (
      <Flex>
        <Button colorScheme="yellow" mt={4} variant="outline" disabled>
          Recording...
        </Button>
        <Button mt={4} variant="ghost" onClick={handleResetFlight}>
          Stop flight
        </Button>
      </Flex>
    );
  }

  if (connected === 'landed') {
    return (
      <Button
        colorScheme="yellow"
        mt={4}
        variant="solid"
        onClick={handleSubmitRecording}
      >
        Submit flight
      </Button>
    );
  }

  return null;
};
