import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Spacer,
  Text,
} from '@chakra-ui/react';

import { getUser } from '../../../api/user';
import { numberFormat } from '../../../helpers/currency';
import { useAuthActions } from '../../app/appHooks';
import Pin from '../../../assets/icons/pin.svg';

export const UserData = () => {
  const { logOut } = useAuthActions();
  const { data, isLoading, isError } = useQuery({
    queryKey: ['user'],
    queryFn: getUser,
  });
  const [isPinned, setIsPinned] = useState(false);

  const handlePinToTop = () => setIsPinned(!isPinned);

  useEffect(() => {
    window.api.pinToTop(isPinned);
  }, [isPinned]);

  const handleLogout = () => {
    logOut();
  };

  if (isLoading) {
    return (
      <div>
        <p>Loading... </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div>
        <p>Oops, something went wrong</p>
      </div>
    );
  }

  return (
    <>
      <Flex mb={2} px={4}>
        <Box>
          <Heading size="xs">Welcome, {data.data.displayName}</Heading>
          <Text>
            Balance: v${numberFormat.format(data.data.Wallet[0].amount)}
          </Text>
        </Box>
        <Spacer />
        <Box>
          <Button
            variant={isPinned ? 'solid' : 'outline'}
            onClick={handlePinToTop}
            colorScheme="teal"
            mr={4}
          >
            <img src={Pin} alt="Pin to top" width={20} />
          </Button>
        </Box>
        <Button variant="solid" onClick={handleLogout}>
          Log out
        </Button>
      </Flex>
      <Divider color="teal" />
    </>
  );
};
