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
  Spinner,
  Text,
  useToast,
} from '@chakra-ui/react';
import { CSSProperties } from '@emotion/serialize';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Key, useEffect, useState } from 'react';
import {
  cancelAssignment,
  getPilotAssignments,
} from '../../../api/assignments';

import { numberFormat } from '../../../helpers/currency';
import { Assignment } from '../../../types/assignments';
import { getPlaneModel } from '../../../helpers/getPlaneModel';
import { getCompanyDetails } from '../../../helpers/getCompanyDetails';
import { useAppDispatch } from '../../../store';
import { setAssignment } from '../../app/appSlice';

dayjs.extend(relativeTime);

const styles: Record<string, CSSProperties> = {
  preFlightWrapper: {
    padding: 4,
    borderRadius: '8px',
    background: '#2A4365',
    marginTop: 4,
    // maxWidth: '600px',
  },
};

export const PreFlight = () => {
  const toast = useToast();
  const queryClient = useQueryClient();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const dispatch = useAppDispatch();

  const preFlightQuery = useQuery({
    queryKey: ['preFlight'],
    queryFn: getPilotAssignments,
  });

  const { data, isLoading } = preFlightQuery;

  useEffect(() => {
    if (isLoading) return;
    // console.log(data.data[0].id);
    const id = data?.data[0]?.id;
    if (id) {
      dispatch(setAssignment(id));
    }
  }, [data]);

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
    queryClient.invalidateQueries({ queryKey: ['preFlight'] });
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  if (isLoading)
    return (
      <Box p={4}>
        <Spinner />
      </Box>
    );

  return (
    <Box p={4}>
      <Heading size="md">Your assignments</Heading>
      {!data.data.length ? (
        <Alert status="info" mt={4}>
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
          {data.data.map((assignment: Assignment, key: Key) => {
            const expires = dayjs(assignment.expires).fromNow();
            // const company =
            //   assignment.issuer &&
            //   getCompanyDetails(assignment.issuer.companyId);
            // console.log(company);

            // const planeModel =
            //   assignment.planeModelId && getPlaneModel(assignment.planeModelId);
            return (
              <Box key={key} sx={styles.preFlightWrapper}>
                <Grid templateColumns="repeat(3, 1fr)" gap={6}>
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
                      Cancel flight
                    </Button>
                  </GridItem>
                  <GridItem colSpan={3}>
                    <hr />
                  </GridItem>
                  {assignment.companyBaseId && (
                    <GridItem>
                      <Text fontSize="xs">Flown for</Text>
                      <Text>{assignment.companyBaseId}</Text>
                    </GridItem>
                  )}
                  {assignment.planeModelId && (
                    <GridItem>
                      <Text fontSize="xs">Booked plane</Text>
                      <Text>{assignment.planeModelId}</Text>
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
    </Box>
  );
};
