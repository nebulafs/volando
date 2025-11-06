import { CSSProperties, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';

import { Box, GridItem, Heading, SimpleGrid, Text } from '@chakra-ui/react';
import { getUserLockedPlanes } from '@/front/api/planes';
import { setLockedPlane } from '@/front/features/app/appSlice';

const styles: Record<string, CSSProperties> = {
  preFlightWrapper: {
    padding: 4,
    borderRadius: '8px',
    background: '#2A4365',
    marginTop: 4,
  },
};

export const LockedPlane = () => {
  const dispatch = useDispatch();

  const lockedPlane = useQuery({
    queryKey: ['lockedPlane'],
    queryFn: getUserLockedPlanes,
  });

  // console.log(lockedPlane.data);

  // get the locked plane, if any
  useEffect(() => {
    if (lockedPlane.isFetching) return;
    const plane = lockedPlane.data.data;
    if (plane && typeof plane === 'object') {
      dispatch(setLockedPlane(plane));
    }
  }, [dispatch, lockedPlane.data, lockedPlane.isFetching]);

  if (lockedPlane.isLoading) return null;
  if (lockedPlane.data.data === '') {
    return null;
  }

  if (typeof lockedPlane.data.data === 'object') {
    const plane = lockedPlane.data.data;
    return (
      <Box mt={4}>
        <Heading size="md">Your plane</Heading>

        <Box sx={styles.preFlightWrapper}>
          <SimpleGrid columns={2}>
            <GridItem>
              <Text fontSize="xs">Model</Text>
              <Text>{plane.model.name}</Text>
            </GridItem>
            <GridItem>
              <Text fontSize="xs">Reg</Text>
              <Text>{plane.registration}</Text>
            </GridItem>
          </SimpleGrid>
        </Box>
      </Box>
    );
  }
  return null;
};
