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
      if (response.status !== 200) {
        delay(() => {
          throw new Error('Values do not match');
        }, 1000);
      }
      window.api.logToFile('CLIENT _ setting fuel');
      if (lockedPlane) {
        await window.api.setFuelWeight(lockedPlane.currentFuel);
      }
    } catch (error: any) {
      console.log(error);
      
      // Check if the error is CLIENT_VERSION_OUTDATED
      if (error?.response?.data?.error === 'CLIENT_VERSION_OUTDATED') {
        // Update the app state to show the outdated version banner
        store.dispatch(setVersionOutdated(error.response.data.requiredVersion));
        
        // Show the toast notification without action button since it might not be supported in this version
        toast({
          title: 'Client Version Outdated',
          description: error.response.data.message,
          status: 'error',
          duration: 10000, // Extended duration for this important message
          isClosable: true,
          position: 'top',
        });
        
        // Also show an alert for important version updates with download link
        alert(`Client Version Outdated: ${error.response.data.message}\nPlease update your application to continue.\nDownload: ${DOWNLOAD_URL}`);
      } else {
        toast({
          title: error?.response?.data?.message || error.message || 'An error occurred',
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

      console.log(data);
      const response = await reportAssignmentPirep(data);
      console.log(response);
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
    } catch (error) {
      console.log(error);
      toast({
        title: error.data.message,
        status: 'error',
        duration: 8000,
        isClosable: true,
        position: 'top',
      });
      // const e = error as any;
      // handleError(error.data.code);
    }
  };

  const handleResetFlight = () => {
    window.api.flightReset();
    setIsValidating(false);
  };

  // cancel flight if the pilot crashes
  useEffect(() => {
    if (simValues.CRASH_FLAG !== 0) {
      handleResetFlight();
    }
  }, [simValues]);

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
