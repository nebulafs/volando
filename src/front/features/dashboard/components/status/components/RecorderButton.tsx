import { useEffect, useState } from 'react';
import { Button, Flex, Spinner, useToast } from '@chakra-ui/react';
import { delay } from 'lodash';
import { useQueryClient } from '@tanstack/react-query';
import { store } from '@/front/store';
import { DOWNLOAD_URL } from '@/front/config';

import { useAppSelector } from '@/front/store';
import {
  selectAssignment,
  selectLockedPlane,
  selectSimStatus,
  selectSimValues,
  setVersionOutdated,
} from '@/front/features/app/appSlice';
import { RecordedFlight, ValidateSimDataPayload } from '@/types/flight';
import {
  reportAssignmentPirep,
  validateSimData,
} from '@/front/api/assignments';

export const RecorderButton = () => {
  const toast = useToast();
  const connected = useAppSelector(selectSimStatus);
  const queryClient = useQueryClient();
  const assignmentId = useAppSelector(selectAssignment);
  const lockedPlane = useAppSelector(selectLockedPlane);
  const simValues = useAppSelector(selectSimValues);
  const [isValidating, setIsValidating] = useState(false);

  const handleStartRecording = async () => {
    // don't record if there is no assignment
    if (!assignmentId) {
      return;
    }
    setIsValidating(true);
    // check the sim data matches the assignment
    const appVersion = await window.api.getAppVersion();
    const values: ValidateSimDataPayload = {
      id: assignmentId,
      lat: +simValues.GPS_POSITION_LAT,
      lon: +simValues.GPS_POSITION_LON,
      atcModel: simValues.ATC_MODEL.toString(),
      clientVersion: appVersion,
    };
    try {
      const response = await validateSimData(values);

      // Handle non-success responses immediately - don't continue if validation fails
      if (response.status < 200 || response.status >= 300) {
        // If response has error data, throw it to be caught by the catch block
        const errorData = response.data?.error
          ? response.data
          : { message: `Validation failed with status: ${response.status}` };
        throw errorData;
      }

      window.api.logToFile('CLIENT _ setting fuel');
      if (lockedPlane) {
        window.api.logToFile(
          `CLIENT _ fuel to set: ${lockedPlane.currentFuel}, engine type: ${lockedPlane.model.typeEngines}`
        );
        console.log(
          `CLIENT _ fuel to set: ${lockedPlane.currentFuel}, engine type: ${lockedPlane.model.typeEngines}`
        );
        await window.api.setFuelWeight(
          lockedPlane.currentFuel,
          lockedPlane.model.typeEngines
        );

        // Wait briefly to ensure fuel has been updated in the sim
        // before starting the flight recording
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    } catch (error: any) {
      // Check if the error is CLIENT_VERSION_OUTDATED
      if (error?.error === 'CLIENT_VERSION_OUTDATED') {
        // Update the app state to show the outdated version banner
        store.dispatch(setVersionOutdated(error.requiredVersion));

        // Show the toast notification without action button since it might not be supported in this version
        toast({
          title: 'Client Version Outdated',
          description: error.data.message || error?.message,
          status: 'error',
          duration: 10000, // Extended duration for this important message
          isClosable: true,
          position: 'top',
        });
      } else {
        // Handle other errors
        const errorMessage =
          error?.message ||
          error?.data?.message ||
          'An error occurred during validation';
        toast({
          title: errorMessage,
          status: 'error',
          duration: 8000,
          isClosable: true,
          position: 'top',
        });
      }

      setIsValidating(false);
      return;
    }

    window.api.logToFile('CLIENT _ start recording');
    // if all good, continue and start recording
    window.api.flightRecord();

    window.api.simStatus();
    window.api.values();
    setIsValidating(false);
    return;
  };

  const handleSubmitRecording = async () => {
    try {
      const data: RecordedFlight = await (async () => {
        const values = await window.api.flightSubmit();
        return {
          ...values,
          aircraftId: lockedPlane ? lockedPlane.id : null,
          assignmentId,
        };
      })();

      // console.log(data);
      const response = await reportAssignmentPirep(data);
      // console.log(response);
      window.api.flightComplete();

      toast({
        title: 'Assignment completed',
        status: 'success',
        duration: 2000,
        isClosable: true,
        position: 'top',
      });
      queryClient.invalidateQueries();
      setIsValidating(false);
    } catch (error: any) {
      console.log(error.data);
      // const err = error.data as AxiosError
      // Check if the error is CLIENT_VERSION_OUTDATED
      if (error?.data.error === 'CLIENT_VERSION_OUTDATED') {
        // Update the app state to show the outdated version banner
        store.dispatch(setVersionOutdated(error?.data.requiredVersion));

        // Show the toast notification without action button since it might not be supported in this version
        toast({
          title: 'Client Version Outdated',
          description: error?.data.message,
          status: 'error',
          duration: 10000, // Extended duration for this important message
          isClosable: true,
          position: 'top',
        });

        // Also show an alert for important version updates with download link
        alert(
          `Client Version Outdated: ${error.data.message}\nPlease update your application to continue.\nDownload: ${DOWNLOAD_URL}`
        );
      } else {
        toast({
          title: error?.data?.message || 'An error occurred',
          status: 'error',
          duration: 8000,
          isClosable: true,
          position: 'top',
        });
      }

      setIsValidating(false);
    }
  };

  const handleResetFlight = () => {
    window.api.flightReset();
    setIsValidating(false);
  };

  // cancel flight if the pilot crashes, but only if we're actually recording
  useEffect(() => {
    // console.log('crash flag', simValues.CRASH_FLAG);

    if (connected === 'recording' || connected === 'landed') {
      // Only reset flight if in recording or landed state (i.e., during an active flight)
      if (simValues.CRASH_FLAG !== 0) {
        handleResetFlight();
      }
    }
  }, [simValues, connected]);

  // the states

  if (connected === 'ready') {
    // Only show the start button if the user has an assignment
    return (
      <Button
        colorScheme="yellow"
        mt={1}
        variant="solid"
        onClick={handleStartRecording}
        rightIcon={isValidating && <Spinner size="sm" />}
        isDisabled={!assignmentId} // Disable button if no assignment
      >
        {assignmentId ? 'Start flight' : 'Get an assignment first'}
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
