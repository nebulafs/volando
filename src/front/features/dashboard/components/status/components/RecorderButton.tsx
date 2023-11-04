import { Button, Flex, useToast } from '@chakra-ui/react';
import { selectSimStatus } from '../../../../app/appSlice';
import { useAppSelector } from '../../../../../store';
import { reportAssignmentPirep } from '../../../../../api/assignments';
import { useErrorHandler } from '../../../../../helpers/errorHandler/useErrorHandler';
import { useQueryClient } from '@tanstack/react-query';

export const RecorderButton = () => {
  const toast = useToast();
  const connected = useAppSelector(selectSimStatus);
  const { handleError } = useErrorHandler();
  const queryClient = useQueryClient();

  const handleStartRecording = async () => {
    await window.api.flightRecord();

    window.api.simStatus();
    window.api.values();
  };

  const handleSubmitRecording = async () => {
    try {
      const data = await window.api.flightSubmit();
      console.log(data);
      const response = await reportAssignmentPirep(data);
      console.log(response);
      window.api.flightComplete();

      toast({
        title: 'Assignment completed',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
      queryClient.invalidateQueries({ queryKey: ['preFlight'] });
    } catch (error) {
      console.log(error);
      const e = error as any;
      handleError(error.data.code);
    }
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
        <Button mt={4} ml={4} variant="ghost" onClick={handleResetFlight}>
          Stop flight
        </Button>
      </Flex>
    );
  }

  if (connected === 'landed') {
    return (
      <>
        <Button
          colorScheme="yellow"
          mt={4}
          variant="solid"
          onClick={handleSubmitRecording}
        >
          Submit flight
        </Button>
        <Button mt={4} variant="outline" onClick={handleResetFlight} ml={2}>
          Reset
        </Button>
      </>
    );
  }

  return null;
};
