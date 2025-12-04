import { Key, useEffect, useState } from 'react';
import {
  Alert,
  AlertIcon,
  AlertTitle,
  Box,
  Button,
  Grid,
  GridItem,
  Heading,
  SimpleGrid,
  Skeleton,
  Spinner,
  Text,
  useToast,
} from '@chakra-ui/react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

import packageData from '../../../../../package.json';
import { cancelAssignment, getPilotAssignments } from '@api/assignments';
import { numberFormat } from '@helpers/currency';
import { useAppDispatch } from '@store';
import { setAssignment } from '@features/app/appSlice';
import { getPlaneModelById } from '@api/planes';
import { getCompanyByBaseId } from '@api/companies';
import { LockedPlane } from './lockedPlane/LockedPlane';
import { Assignment } from '@/front/types/assignments';

// eslint-disable-next-line import/no-named-as-default-member
dayjs.extend(relativeTime);

export const PreFlight = () => {
  const toast = useToast();
  const queryClient = useQueryClient();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const dispatch = useAppDispatch();

  const preFlightQuery = useQuery({
    queryKey: ['preFlight'],
    queryFn: getPilotAssignments,
  });

  const planeModel = useQuery({
    queryKey: ['planeModel', preFlightQuery],
    queryFn: () => {
      const firstAssignment = preFlightQuery.data?.data?.find(
        (assignment) => assignment !== null
      );
      if (firstAssignment && firstAssignment.planeModelId) {
        return getPlaneModelById(firstAssignment.planeModelId);
      }
      throw new Error('No valid assignment or plane model ID found');
    },
    enabled: !!(
      preFlightQuery.data?.data &&
      preFlightQuery.data.data.some(
        (assignment) => assignment !== null && assignment.planeModelId !== null
      )
    ),
  });

  const company = useQuery({
    queryKey: ['company', preFlightQuery],
    queryFn: () => {
      const firstAssignment = preFlightQuery.data?.data?.find(
        (assignment) => assignment !== null
      );
      if (firstAssignment && firstAssignment.companyBaseId) {
        return getCompanyByBaseId(firstAssignment.companyBaseId);
      }
      throw new Error('No valid assignment or company base ID found');
    },
    enabled: !!(
      preFlightQuery.data?.data &&
      preFlightQuery.data.data.some(
        (assignment) => assignment !== null && assignment.companyBaseId !== null
      )
    ),
  });

  // get the assignment
  useEffect(() => {
    if (preFlightQuery.isLoading || preFlightQuery.isError) return;
    const firstAssignment = preFlightQuery.data?.data?.find(
      (assignment) => assignment !== null
    );
    const id = firstAssignment?.id;
    if (id) {
      dispatch(setAssignment(id));
    }
  }, [
    dispatch,
    preFlightQuery.data?.data,
    preFlightQuery.isError,
    preFlightQuery.isLoading,
  ]);

  const handleCancelAssignment = async (id: string) => {
    const response = await cancelAssignment(id);
    if (response.status === 200) {
      handleRefresh();
      toast({
        title: 'Assignment cancelled',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } else {
      console.error('something went wrong');
      toast({
        title: "Couldn't cancel assignment",
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    queryClient.invalidateQueries();
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  if (preFlightQuery.isLoading)
    return (
      <Box p={4}>
        <Spinner />
      </Box>
    );

  return (
    <Box p={4}>
      <Heading size="md">Your assignments</Heading>
      {!preFlightQuery.data.data ||
      preFlightQuery.data.data.filter((a: Assignment | null) => a !== null)
        .length === 0 ? (
        <Alert status="info" mt={2}>
          <AlertIcon />
          <AlertTitle>You don&apos;t have any assignments! 😱</AlertTitle>
          <Button
            onClick={handleRefresh}
            rightIcon={isRefreshing && <Spinner size="sm" />}
            disabled={isRefreshing && true}
          >
            Refresh
          </Button>
        </Alert>
      ) : (
        <>
          {preFlightQuery.data.data
            .filter((assignment: Assignment | null) => assignment !== null) // Filter out null assignments
            .map((assignment: Assignment, key: Key) => {
              const expires = dayjs(assignment.expires).fromNow();

              return (
                <Box
                  key={key}
                  p={4}
                  mt={1}
                  background="#2A4365"
                  borderRadius={8}
                >
                  <Grid templateColumns="repeat(3, 1fr)" gap={2}>
                    <GridItem>
                      <SimpleGrid columns={2}>
                        <GridItem>
                          <Text fontSize="xs">From</Text>
                          <Text>{assignment.originIcao}</Text>
                        </GridItem>
                        <GridItem>
                          <Text fontSize="xs">To</Text>
                          <Text>{assignment.destinationIcao}</Text>
                        </GridItem>
                      </SimpleGrid>
                    </GridItem>
                    <GridItem colSpan={2}>
                      <Button
                        mt={2}
                        ml="auto"
                        onClick={() => handleCancelAssignment(assignment.id)}
                      >
                        Cancel assignment
                      </Button>
                    </GridItem>
                    <GridItem colSpan={3}>
                      <hr />
                    </GridItem>
                    {assignment.companyBaseId && company.data && (
                      <GridItem>
                        <Text fontSize="xs">Flown for</Text>
                        <Skeleton isLoaded={company.isFetched}>
                          <Text>{company.data.data.name}</Text>
                        </Skeleton>
                      </GridItem>
                    )}
                    {assignment.planeModelId && planeModel.data && (
                      <GridItem>
                        <Text fontSize="xs">Booked plane</Text>
                        <Skeleton isLoaded={planeModel.isFetched}>
                          <Text>{planeModel.data.data.name}</Text>
                        </Skeleton>
                      </GridItem>
                    )}
                    <GridItem colSpan={3}>
                      <hr />
                    </GridItem>
                    <GridItem>
                      <Text fontSize="xs">Payment</Text>
                      <Text>v{numberFormat.format(assignment.fee)}</Text>
                    </GridItem>
                    <GridItem>
                      <Text fontSize="xs">Expires</Text>
                      <Text>{expires}</Text>
                    </GridItem>
                    <GridItem>
                      <Text fontSize="xs">Distance</Text>
                      <Text>{assignment.distance.toFixed(1)} nm</Text>
                    </GridItem>

                    <GridItem>
                      <Text fontSize="xs">Pax</Text>
                      <Text>{assignment.pax}</Text>
                    </GridItem>

                    <GridItem>
                      <Text fontSize="xs">Cargo</Text>
                      <Text>{assignment.cargo} lbs</Text>
                    </GridItem>
                  </Grid>
                </Box>
              );
            })}
        </>
      )}
      <LockedPlane />
      <Text mt={2} color="gray.500">
        version {packageData.version}
      </Text>
    </Box>
  );
};
